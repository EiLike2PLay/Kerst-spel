// HTTPS static server so a phone on the same Wi-Fi can use the camera.
// Run: node serve.mjs   → open the printed https://<ip>:8443 on your phone, accept the certificate warning.
import https from "node:https";
import { readFileSync, existsSync, statSync, mkdirSync } from "node:fs";
import { execSync } from "node:child_process";
import { networkInterfaces } from "node:os";
import { extname, join, normalize } from "node:path";

const root = import.meta.dirname, dir = join(root, "public"), PORT = 8443;
const key = join(root, "cert", "key.pem"), crt = join(root, "cert", "cert.pem");
if (!existsSync(key)) {
  // ponytail: self-signed cert; phone shows a warning once. Use mkcert or real hosting when that gets annoying.
  mkdirSync(join(root, "cert"), { recursive: true });
  execSync(`openssl req -x509 -newkey rsa:2048 -nodes -days 825 -subj "/CN=tvgame" -keyout "${key}" -out "${crt}"`, { stdio: "inherit" });
}

const types = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".png": "image/png", ".svg": "image/svg+xml", ".json": "application/json" };

https.createServer({ key: readFileSync(key), cert: readFileSync(crt) }, (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "https://x").pathname)).replace(/^([\\/]\.\.)+/, "");
  const file = join(dir, path.endsWith("/") || path === "\\" ? "index.html" : path);
  if (!file.startsWith(dir) || !existsSync(file) || !statSync(file).isFile()) { res.writeHead(404).end("niet gevonden"); return; }
  res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream", "cache-control": "no-store" });
  res.end(readFileSync(file));
}).listen(PORT, () => {
  for (const nets of Object.values(networkInterfaces()))
    for (const n of nets) if (n.family === "IPv4" && !n.internal) console.log(`Open op je telefoon: https://${n.address}:${PORT}`);
});
