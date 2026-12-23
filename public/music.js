// Christmas tunes per game, played by the browser itself: no sound files, all melodies are out of copyright.
// Notation: note:beats, "-" = rest. bass = one chord root per bar.
const JB = "E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1 F4:1 F4:1 E4:1 E4:1 E4:1 E4:1 D4:1 D4:1 E4:1 D4:2 G4:2 E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1 F4:1 F4:1 E4:1 E4:1 E4:1 G4:1 G4:1 F4:1 D4:1 C4:4";
const DECK = "G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4:1 B3:1 C4:2";
const BELLS = "Bb4:1 A4:.5 Bb4:.5 G4:1", HIGH = "D5:1 C5:.5 D5:.5 Bb4:1", x4 = s => [s, s, s, s].join(" ");
const ROOF = "G4:1 G4:.5 A4:.5 G4:1 E4:.5 D4:.5 C4:1 E4:1 G4:2", SHIP = "G4:2 G4:1 A4:2 B4:1 D5:2 B4:1 A4:2 C5:1 B4:2 G4:1";
const GLORIA = "C5:2 D5:.5 C5:.5 Bb4:.5 A4:.5 Bb4:2 C5:.5 Bb4:.5 A4:.5 G4:.5 A4:2 Bb4:.5 A4:.5 G4:.5 F4:.5 G4:1.5 C4:.5 C4:2 F4:1 G4:1 A4:1 Bb4:1", ANG = "A4:1 A4:1 A4:1 C5:1 C5:1.5 Bb4:.5 A4:2 A4:1 G4:1 A4:1 C5:1 A4:1.5 G4:.5 F4:2";
const NOEL = "E4:.5 D4:.5 C4:1.5 D4:.5 E4:.5 F4:.5 G4:2 A4:.5 B4:.5 C5:1 B4:1 A4:1 G4:2 A4:.5 B4:.5 C5:1 B4:1 A4:1 G4:1 A4:1 B4:1 C5:1 G4:1 F4:1 E4:2", DING = "G4:1 G4:1 A4:.5 G4:.5 F#4:.5 E4:.5 D4:2 D4:2 E4:1 G4:1 G4:1 F#4:1 G4:2 G4:2";
const HOLLY = "G4:.5 G4:.5 G4:1 E5:1 D5:1 B4:1.5 G4:.5 G4:.5 G4:.5 G4:1 E5:1 D5:2 D5:.5 C5:.5 B4:.5 A4:.5 G4:1 B4:.5 B4:.5 E4:.5 E4:.5 D4:1 G4:.5 A4:.5 B4:.5 C5:.5 B4:1 A4:1 G4:2";
const MANGER = "C5:1 C5:1 Bb4:1 A4:1 A4:1 G4:1 F4:1 F4:1 E4:1 D4:1 C4:2";
export const TUNES = {
  // The First Noel, Angels We Have Heard on High, The Holly and the Ivy, Ding Dong Merrily (1589), Away in a Manger (Murray, 1887)
  noel: { bpm: 112, bar: 3, up: 1, bass: "C C F C F G C C C C F C F G C C", m: `${NOEL} E4:.5 D4:.5 C4:1.5 D4:.5 E4:.5 F4:.5 G4:2 C5:.5 B4:.5 A4:2 A4:1 G4:3 C5:1 B4:1 A4:1 G4:1 A4:1 B4:1 C5:1 G4:1 F4:1 E4:2` },
  angels: { bpm: 138, bar: 4, bells: 1, bass: "F F F F F F F F F Bb F C F C F Bb F C F C F", m: `${ANG} ${ANG} ${GLORIA} A4:2 G4:2 ${GLORIA} A4:2 G4:2 F4:4` },
  holly: { bpm: 120, bar: 3, up: 1, bells: 1, bass: "G G G D G C G D G G G D G C G D", m: `G4:1 ${HOLLY} G4:1 ${HOLLY}` },
  dingdong: { bpm: 176, bar: 4, bells: 1, bass: "G D C G G D C G G C G D C D C G", m: `${DING} ${DING} D5:1.5 C5:.5 B4:.5 C5:.5 D5:.5 B4:.5 C5:1.5 B4:.5 A4:.5 B4:.5 C5:.5 A4:.5 B4:1.5 A4:.5 G4:.5 A4:.5 B4:.5 G4:.5 A4:1.5 G4:.5 F#4:.5 G4:.5 A4:.5 F#4:.5 G4:1.5 F#4:.5 E4:.5 F#4:.5 G4:.5 E4:.5 F#4:1.5 E4:.5 D4:2 E4:1 G4:1 G4:1 F#4:1 G4:2 G4:2` },
  manger: { bpm: 116, bar: 3, up: 1, soft: 1, bass: "F F Bb F C C C F F F Bb F C F C F", m: `${MANGER} C4:1 C4:1 D4:1 C4:1 C4:1 G4:1 E4:1 D4:1 C4:1 F4:1 A4:2 ${MANGER} C5:1 Bb4:1 A4:1 G4:1 A4:1 G4:1 F4:1 G4:1 D4:1 E4:1 F4:2` },
  // Up on the Housetop (Hanby, 1864), I Saw Three Ships, Patapan (La Monnoye, 1720)
  housetop: { bpm: 168, bar: 4, bells: 1, bass: "C C F G C C F G F C G C C F C G", m: `${ROOF} A4:1 A4:1 G4:1 E4:1 D4:1 G4:1 G4:2 ${ROOF} A4:1 A4:.5 A4:.5 G4:1 E4:.5 E4:.5 D4:1 G4:1 C4:2 F4:1 F4:1 A4:2 G4:1 G4:.5 G4:.5 E4:2 D4:1 F4:1 F4:2 E4:1 G4:.5 G4:.5 C4:1 E4:1 G4:1 G4:.5 A4:.5 G4:1 E4:1 F4:1 G4:1 A4:2 G4:1 G4:.5 A4:.5 G4:1 E4:.5 E4:.5 D4:1 G4:1 C4:2` },
  ships: { bpm: 270, bar: 3, up: 1, bass: "G G G D G G D D G G G D G G D G", m: `D4:1 ${SHIP} G4:2 B4:1 A4:2 F#4:1 D4:2 D4:1 ${SHIP} G4:1 A4:1 B4:1 A4:3 G4:2` },
  // Coventry Carol (16th century)
  coventry: { bpm: 108, bar: 3, soft: 1, bass: "G G F D G C G F D F D G C G", m: "G4:1 G4:1 F#4:1 G4:2 Bb4:1 A4:2 G4:1 F#4:3 G4:1 A4:1 Bb4:1 C5:1 A4:2 G4:2 D5:1 C5:2 Bb4:1 A4:2 Bb4:1 A4:2 G4:1 F#4:3 G4:1 F#4:1 G4:1 C5:1 A4:2 B4:3" },
  patapan: { bpm: 150, bar: 4, up: 2, soft: 1, bass: "G G G D D G G D D G D G", m: "G4:1 G4:1 D5:1 D5:1 C5:1 D5:1 Bb4:1 A4:.5 Bb4:.5 C5:1 A4:1 D5:2 Bb4:2 A4:2 A4:1 Bb4:1 A4:1 F#4:1 G4:1 A4:1 Bb4:2 G4:.5 A4:.5 Bb4:.5 C5:.5 D5:2 C5:.5 D5:.5 C5:.5 Bb4:.5 A4:2 A4:1 Bb4:1 A4:1 F#4:1 G4:1 A4:1 Bb4:1 A4:.5 Bb4:.5 C5:1 Bb4:.5 A4:.5 D5:2 A4:2 G4:2" },
  jingle: { bpm: 190, bar: 4, bells: 1, bass: "C C C C F C D G C C C C F C G C", m: JB },
  deck: { bpm: 150, bar: 4, bells: 1, bass: "C C G C C C G C G C G G C C F C", m: `${DECK} ${DECK} D4:1.5 E4:.5 F4:1 D4:1 E4:1.5 F4:.5 G4:1 D4:1 E4:.5 F#4:.5 G4:1 A4:.5 B4:.5 C5:1 B4:1 A4:1 G4:2 G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 A4:.5 A4:.5 A4:.5 A4:.5 G4:1.5 F4:.5 E4:1 D4:1 C4:2` },
  wenceslas: { bpm: 140, bar: 4, bells: 1, bass: "C C F C C C F C C C F C G G C F C", m: "C4:1 C4:1 C4:1 D4:1 C4:1 C4:1 G3:2 A3:1 G3:1 A3:1 B3:1 C4:2 C4:2 C4:1 C4:1 C4:1 D4:1 C4:1 C4:1 G3:2 A3:1 G3:1 A3:1 B3:1 C4:2 C4:2 G4:1 F4:1 E4:1 D4:1 E4:1 D4:1 C4:2 A3:1 G3:1 A3:1 B3:1 C4:2 C4:2 G3:1 G3:1 A3:1 B3:1 C4:1 C4:1 D4:2 G4:1 F4:1 E4:1 D4:1 C4:2 F4:2 C4:4" },
  tannenbaum: { bpm: 100, bar: 3, up: 1, bass: "F F C F F F C F Bb C C F F F C F", m: `${["", ""].map(() => "C4:1 F4:.75 F4:.25 F4:1 G4:1 A4:.75 A4:.25 A4:1.5 A4:.5 G4:.5 A4:.5 Bb4:1 E4:1 G4:1 F4:1").join(" ")} -:.5 C5:.5 C5:.5 A4:.5 D5:1.5 C5:.5 C5:.5 Bb4:.5 Bb4:1.5 Bb4:.5 Bb4:.5 G4:.5 C5:1.5 Bb4:.5 Bb4:.5 A4:.5 A4:1 C4:1 F4:.75 F4:.25 F4:1 G4:1 A4:.75 A4:.25 A4:1.5 A4:.5 G4:.5 A4:.5 Bb4:1 E4:1 G4:1 F4:1` },
  joy: { bpm: 104, bar: 2, bells: 1, bass: "C C C C F G C C C C C C C G G C C G C", m: "C5:1 B4:.75 A4:.25 G4:1.5 F4:.5 E4:1 D4:1 C4:1.5 G4:.5 A4:1.5 A4:.5 B4:1.5 B4:.5 C5:1.5 C5:.5 C5:.5 B4:.5 A4:.5 G4:.5 G4:.75 F4:.25 E4:.5 C5:.5 C5:.5 B4:.5 A4:.5 G4:.5 G4:.75 F4:.25 E4:.5 E4:.5 E4:.5 E4:.5 E4:.5 E4:.25 F4:.25 G4:1.5 F4:.25 E4:.25 D4:.5 D4:.5 D4:.5 D4:.25 E4:.25 F4:1.5 E4:.25 D4:.25 C4:.5 C5:1 A4:.5 G4:.75 F4:.25 E4:.5 F4:.5 E4:1 D4:1 C4:2" },
  kings: { bpm: 150, bar: 3, bass: "E E B E E E B E G D G G A E E E D G G C G G G C G G D G G G G C G", m: "B4:2 A4:1 G4:2 E4:1 F#4:1 G4:1 F#4:1 E4:3 B4:2 A4:1 G4:2 E4:1 F#4:1 G4:1 F#4:1 E4:3 G4:2 G4:1 A4:2 A4:1 B4:2 B4:1 D5:1 C5:1 B4:1 A4:1 B4:1 A4:1 G4:2 F#4:1 E4:3 E4:3 F#4:3 G4:2 G4:1 G4:2 D4:1 G4:2 E4:1 G4:3 G4:2 G4:1 G4:2 D4:1 G4:2 E4:1 G4:3 G4:2 A4:1 B4:2 C5:1 B4:2 A4:1 B4:3 G4:2 G4:1 G4:2 D4:1 G4:2 E4:1 G4:3" },
  wish: { bpm: 170, bar: 3, up: 1, bells: 1, bass: "C F D G E A F C C G D G C C F C", m: "G4:1 C5:1 C5:.5 D5:.5 C5:.5 B4:.5 A4:1 A4:1 A4:1 D5:1 D5:.5 E5:.5 D5:.5 C5:.5 B4:1 G4:1 G4:1 E5:1 E5:.5 F5:.5 E5:.5 D5:.5 C5:1 A4:1 G4:.5 G4:.5 A4:1 D5:1 B4:1 C5:2 G4:1 C5:1 C5:1 C5:1 B4:2 B4:1 C5:1 B4:1 A4:1 G4:2 D5:1 E5:1 D5:1 C5:1 G5:1 G4:1 G4:.5 G4:.5 A4:1 D5:1 B4:1 C5:2" },
  // Jingle Bells in a crooked minor key: something is not right here
  sly: { bpm: 132, bar: 4, soft: 1, bass: "C C C C F C D G C C C C F C G C", m: JB.replace(/E4/g, "Eb4").replace(/A4/g, "Ab4") },
  sugarplum: { bpm: 84, bar: 2, soft: 1, bass: "E E E E E E E E", m: ["", ""].map(() => "G5:.25 E5:.25 G5:.5 F#5:.5 D#5:.5 E5:.5 D5:.25 D5:.25 D5:.5 C#5:.25 C#5:.25 C#5:.5 C5:.25 C5:.25 C5:.5 B4:.25 E5:.25 C5:.25 E5:.25 B4:1.5").join(" ") },
  gentlemen: { bpm: 132, bar: 4, up: 1, soft: 1, bass: "E E C B E E C B A G E D G B E D G B E", m: `${["", ""].map(() => "E4:1 E4:1 B4:1 B4:1 A4:1 G4:1 F#4:1 E4:1 D4:1 E4:1 F#4:1 G4:1 A4:1 B4:3").join(" ")} B4:1 C5:1 A4:1 B4:1 C5:1 D5:1 E5:1 B4:1 A4:1 G4:1 E4:1 F#4:1 G4:1 A4:2 G4:1 A4:1 B4:2 C5:1 B4:1 B4:1 A4:1 G4:1 F#4:1 E4:2 G4:.5 F#4:.5 E4:1 A4:2 G4:1 A4:1 B4:1 C5:1 D5:1 E5:1 B4:1 A4:1 G4:1 F#4:1 E4:3` },
  silent: { bpm: 96, bar: 3, soft: 1, bass: "C C C C G G C C F F C C F F C C G G C C C G C C", m: "G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 C5:1 G4:1 E4:1 G4:1.5 F4:.5 D4:1 C4:6" },
  carol: { bpm: 176, bar: 3, bass: "G F Eb D G F Eb D G F Eb D G F Eb D", m: `${x4(BELLS)} ${x4(BELLS)} ${x4(HIGH)} ${x4(HIGH)}` },
  hark: { bpm: 132, bar: 4, bells: 1, bass: "F F F F F F C C F Bb F Bb Bb G C F Bb G C F", m: "C4:1 F4:1 F4:1.5 E4:.5 F4:1 A4:1 A4:1 G4:1 C5:1 C5:1 C5:1.5 Bb4:.5 A4:1 G4:1 A4:2 C4:1 F4:1 F4:1.5 E4:.5 F4:1 A4:1 A4:1 G4:1 C5:1 G4:1 G4:1.5 E4:.5 E4:1 D4:1 C4:2 C5:1 C5:1 C5:1 F4:1 Bb4:1 A4:1 A4:1 G4:1 C5:1 C5:1 C5:1 F4:1 Bb4:1 A4:1 A4:1 G4:1 D5:1 D5:1 D5:1 C5:1 Bb4:1 A4:1 Bb4:2 G4:1 A4:.5 Bb4:.5 C5:1.5 F4:.5 F4:1 G4:1 A4:2 D5:1.5 D5:.5 D5:1 C5:1 Bb4:1 A4:1 Bb4:2 G4:1 A4:.5 Bb4:.5 C5:1.5 F4:.5 F4:1 G4:1 F4:2" },
  adeste: { bpm: 126, bar: 4, up: 1, bass: "C G C G A G G G C C C G G C G C G G G C", m: "C4:1 C4:2 G3:1 C4:1 D4:2 G3:2 E4:1 D4:1 E4:1 F4:1 E4:2 D4:1 C4:1 C4:2 B3:1 A3:1 B3:1 C4:1 D4:1 E4:1 B3:2 A3:1.5 G3:.5 G3:4 G4:2 F4:1 E4:1 F4:2 E4:2 D4:1 E4:1 C4:1 D4:1 B3:1.5 A3:.5 G3:1 C4:1 C4:1 B3:1 C4:1 D4:1 C4:2 G3:1 E4:1 E4:1 D4:1 E4:1 F4:1 E4:2 D4:1 E4:1 F4:1 E4:1 D4:1 C4:1 B3:2 C4:1 F4:1 E4:2 D4:1.5 C4:.5 C4:3" },
  greensleeves: { bpm: 170, bar: 3, up: 1, bass: "A A G G A A E E A A G G A E A A C C G G A A E E C C G G A E A A", m: `${["C5:2 A4:1 A4:1.5 G#4:.5 A4:1 B4:2 G#4:1 E4:2 A4:1", "C5:1.5 B4:.5 A4:1 G#4:1.5 F#4:.5 G#4:1 A4:3 A4:3"].map(e => `C5:2 D5:1 E5:1.5 F5:.5 E5:1 D5:2 B4:1 G4:1.5 A4:.5 B4:1 ${e}`).join(" ").replace(/^/, "A4:1 ")} G5:3 G5:1.5 F#5:.5 E5:1 D5:2 B4:1 G4:1.5 A4:.5 B4:1 C5:2 A4:1 A4:1.5 G#4:.5 A4:1 B4:2 G#4:1 E4:3 G5:3 G5:1.5 F#5:.5 E5:1 D5:2 B4:1 G4:1.5 A4:.5 B4:1 C5:1.5 B4:.5 A4:1 G#4:1.5 F#4:.5 G#4:1 A4:3 A4:2` },
};
export const TUNE_OF = { quiz: "deck", tf: "wenceslas", num: "tannenbaum", math: "joy", geo: "kings", herd: "wish", liar: "sly", grinch: "sugarplum", spy: "gentlemen", react: "silent", dodge: "carol", freeze: "jingle", simon: "adeste", wall: "greensleeves", know: "ships", draw: "housetop", split: "patapan", algebra: "coventry", scale: "angels", hum: "manger", loot: "dingdong", word: "holly", order: "noel", glass: "hark" };
const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
export const freq = n => { const [, l, a, o] = n.match(/^([A-G])([#b]?)(\d)$/); return 440 * 2 ** ((STEP[l] + (a === "#" ? 1 : a === "b" ? -1 : 0) + 12 * (o - 4) - 9) / 12); };
export const parse = t => t.m.trim().split(/\s+/).map(x => { const [n, d] = x.split(":"); return [n, Number(d)]; });

let ac, out, timer, name = null, hushed = false;
export const musicOn = () => localStorage.music !== "off";
const level = () => { if (out) out.gain.setTargetAtTime(musicOn() && !hushed ? 0.5 : 0, ac.currentTime, 0.04); };
export function hush(on) { hushed = on; level(); }   // Bevries!: silence while the light is red
export function toggleMusic() { localStorage.music = musicOn() ? "off" : "on"; level(); }
function tone(f, t, d, vol, type) {
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0005, t + d);
  o.connect(g).connect(out); o.start(t); o.stop(t + d + 0.02);
}
export function play(ctx, tune) {   // loops until another tune (or null) is asked for
  if (tune === name) return;
  clearInterval(timer); name = tune;
  if (out) { const old = out; old.gain.setTargetAtTime(0, ac.currentTime, 0.1); setTimeout(() => old.disconnect(), 900); out = null; }
  if (!tune || !ctx) { name = ctx ? tune : null; return; }
  ac = ctx; hushed = false; out = ac.createGain(); out.gain.value = 0; out.connect(ac.destination); level();
  const T = TUNES[tune], notes = parse(T), roots = T.bass.split(" "), beat = 60 / T.bpm, len = notes.reduce((a, n) => a + n[1], 0), v = T.soft ? 0.7 : 1;
  const ev = []; let b = 0;
  for (const [n, d] of notes) { if (n !== "-") ev.push([b, () => freq(n), d]); b += d; }
  for (let i = 0, at = T.up || 0; at < len; i++, at += T.bar) ev.push([at, () => freq(roots[i % roots.length] + "3") , 0]);
  if (T.bells) for (let i = 0; i < len; i++) ev.push([i, null, 0]);
  ev.sort((x, y) => x[0] - y[0]);
  let start = ac.currentTime + 0.15, k = 0;
  timer = setInterval(() => {
    if (start + len * beat < ac.currentTime) { start = ac.currentTime + 0.05; k = 0; }   // the tab slept: start again, don't catch up
    while (true) {
      if (k === ev.length) { k = 0; start += len * beat; }
      const [at, f, d] = ev[k], t = start + at * beat;
      if (t > ac.currentTime + 0.5) return;
      if (!f) tone(6200, t, 0.05, 0.012, "square");
      else if (d) { const h = f(); tone(h, t, Math.max(0.35, d * beat * 1.3), 0.13 * v, "triangle"); tone(h * 3, t, 0.25, 0.022 * v, "sine"); }
      else { const h = f(); tone(h / 2, t, T.bar * beat, 0.13 * v, "triangle"); tone(h * 1.5, t + beat, beat * 1.2, 0.035 * v, "triangle"); }
      k++;
    }
  }, 120);
}
