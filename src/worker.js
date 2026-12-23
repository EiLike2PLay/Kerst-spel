import nhi, { rain } from "./nhi.js";
import { DurableObject } from "cloudflare:workers";

// Same palette as the TV (public/index.html COLORS); every player gets the first free one.
const COLORS = ["#ff3b5c", "#2f8bff", "#20c76a", "#ffc21a", "#a855f7", "#ff8a1f"];
const KEEP_MS = 36 * 3600e3;   // long enough for "tomorrow evening again"
const json = o => JSON.stringify(o);

// One Room per 4-letter code. The TV ("host") runs the games; phones ("player") join and answer.
// The room only remembers the players + the current phone screen, and passes messages along.
export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));   // phones and TV check that their connection is still alive
  }
  async fetch(req) {
    if (req.headers.get("Upgrade") !== "websocket") return new Response("websocket only", { status: 426 });
    const url = new URL(req.url), role = url.searchParams.get("role") === "host" ? "host" : "player";
    const id = url.searchParams.get("id") || "";
    if (role === "player" && !/^[\w-]{1,40}$/.test(id)) return new Response("bad id", { status: 400 });
    if (role === "host") {   // the first TV that opens the room owns it; others knowing the code can't take over
      const key = url.searchParams.get("key") || "", owner = await this.ctx.storage.get("hostKey");
      if (!/^[\w-]{8,64}$/.test(key)) return new Response("key missing", { status: 403 });
      if (owner && owner !== key) return new Response("not the host", { status: 403 });
      if (!owner) await this.ctx.storage.put("hostKey", key);
    }
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server, [role]);
    server.serializeAttachment({ role, id });
    if (role === "host") {
      await this.ctx.storage.setAlarm(Date.now() + KEEP_MS);   // forget the room some time after the TV was last here
      server.send(json({ t: "players", list: await this.list() }));
    } else {
      await this.pushGuests(server);
      const me = await this.ctx.storage.get("p:" + id);
      server.send(json(me ? { t: "you", ...me } : { t: "new" }));
      if (me) {
        await this.sendScreens(server, id);
        await this.pushPlayers();
      }
    }
    return new Response(null, { status: 101, webSocket: client });
  }

  async list(leaving) {
    const online = new Set(this.ctx.getWebSockets("player").filter(ws => ws !== leaving).map(ws => ws.deserializeAttachment().id));
    const all = [...(await this.ctx.storage.list({ prefix: "p:" })).values()].sort((a, b) => a.joined - b.joined);
    return all.map(p => ({ ...p, online: online.has(p.id) }));
  }
  async sendScreens(ws, id) {
    const screen = await this.ctx.storage.get("screen"), mine = await this.ctx.storage.get("s:" + id);
    if (screen) ws.send(screen);
    if (mine) ws.send(mine);
  }
  // the names expected this evening + which ones a phone already uses, so everyone can tap their own
  async pushGuests(ws) {
    const names = await this.ctx.storage.get("guests");
    if (!names) return;
    const msg = json({ t: "guests", names, taken: (await this.list()).map(p => p.name) });
    if (ws) ws.send(msg); else this.send("player", msg);
  }
  async pushPlayers(leaving) { this.send("host", json({ t: "players", list: await this.list(leaving) })); }
  send(tag, msg, onlyId) {
    for (const ws of this.ctx.getWebSockets(tag)) {
      if (onlyId && ws.deserializeAttachment().id !== onlyId) continue;
      try { ws.send(msg); } catch {}
    }
  }

  async webSocketMessage(ws, raw) {
    if (typeof raw !== "string" || raw.length > 200_000) return;
    let m; try { m = JSON.parse(raw); } catch { return; }
    const { role, id } = ws.deserializeAttachment();
    if (role === "player") {
      const known = await this.ctx.storage.get("p:" + id);
      if (m.t === "join") {
        const players = await this.list();
        let free = COLORS.find(c => !players.some(p => p.color === c && p.id !== id));
        if (!known && !free) {   // full: someone from the other evening (not on the guest list, not here) makes room
          const names = (await this.ctx.storage.get("guests") || []).map(n => n.toLowerCase());
          const gone = names.length && players.find(p => !p.online && !names.includes(p.name.toLowerCase()));
          if (gone) { await this.ctx.storage.delete("p:" + gone.id); free = gone.color; }
        }
        if (!known && !free) return ws.send(json({ t: "full" }));
        const photo = typeof m.photo === "string" && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/]+=*$/.test(m.photo) && m.photo.length < 150_000 ? m.photo : known?.photo || "";
        const p = { id, name: String(m.name || "").trim().slice(0, 14) || "Speler", photo, color: known?.color || free, joined: known?.joined || Date.now() };
        await this.ctx.storage.put("p:" + id, p);
        ws.send(json({ t: "you", ...p }));
        await this.sendScreens(ws, id);
        await this.pushPlayers();
        await this.pushGuests();
      } else if (m.t === "selfie") {
        if (String(m.name).trim().toLowerCase() === "nhi") ws.send(json({ t: "face", photo: nhi }));   // the joke: this photo instead of the selfie
      } else if (m.t === "answer" && known) {
        this.send("host", json({ t: "answer", id, q: m.q, a: m.a }));
      }
    } else if (m.t === "rain") {   // the TV asks for them at the end of the 28th
      ws.send(json({ t: "rain", photos: rain }));
    } else if (m.t === "screen") {   // what every phone should show now
      await this.ctx.storage.setAlarm(Date.now() + KEEP_MS);   // still playing: never forget the room mid-game
      const s = json({ t: "screen", s: m.s });
      await this.ctx.storage.put("screen", s);
      const own = [...(await this.ctx.storage.list({ prefix: "s:" })).keys()];   // per-phone screens are now outdated
      if (own.length) await this.ctx.storage.delete(own);
      this.send("player", s);
    } else if (m.t === "guests") {
      if (!Array.isArray(m.names)) return;
      await this.ctx.storage.put("guests", m.names.slice(0, COLORS.length).map(n => String(n).slice(0, 14)));
      await this.pushGuests();
    } else if (m.t === "to") {       // a message for one phone (e.g. "correct! +180")
      if (!m.msg || typeof m.msg !== "object") return;
      const msg = json(m.msg);
      if (m.msg.t === "screen") await this.ctx.storage.put("s:" + m.id, msg);
      this.send("player", msg, String(m.id));
    } else if (m.t === "kick") {
      await this.ctx.storage.delete("p:" + m.id);
      this.send("player", json({ t: "kicked" }), String(m.id));
      await this.pushPlayers();
      await this.pushGuests();
    }
  }

  async webSocketClose(ws) {
    try { ws.close(); } catch {}   // finish the goodbye, otherwise the phone waits 10 s before it reconnects
    if (ws.deserializeAttachment().role === "player") await this.pushPlayers(ws);
  }

  async alarm() { await this.ctx.storage.deleteAll(); }
}

export default {
  async fetch(req, env) {
    const m = new URL(req.url).pathname.match(/^\/ws\/([A-Z]{4})$/);
    if (m) return env.ROOMS.get(env.ROOMS.idFromName(m[1])).fetch(req);
    return env.ASSETS.fetch(req);
  },
};
