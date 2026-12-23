// Self-check for the camera pose detectors in public/index.html (run: node pose-check.js): stick figures + a few realistic variants must give exactly the expected pose.
const src = require("fs").readFileSync(__dirname + "/public/index.html", "utf8"), grab = re => src.match(re)[0];
const video = { videoWidth: 1280, videoHeight: 720 };
eval([grab(/const POSE_UP[\s\S]*?const POSES = .*\n/), grab(/function doing[\s\S]*?\n}\n/), grab(/const ARMS = \{[\s\S]*?\n};\n/)].join("\n").replace(/const /g, "var ").replace("function doing", "globalThis.doing=function"));
const a = 16 / 9, L = (u, v) => ({ x: 0.5 + u * 0.25 / a, y: 0.5 + v * 0.25, visibility: 1 });
function lms([el, wl, er, wr]) {
  const l = Array.from({ length: 33 }, () => L(0, 0));
  l[0] = L(0, -0.75); l[11] = L(0.25, -0.5); l[12] = L(-0.25, -0.5); l[23] = L(0.15, 0.1); l[24] = L(-0.15, 0.1);
  l[13] = L(...er); l[15] = L(...wr); l[14] = L(...el); l[16] = L(...wl); return l;
}
const cases = Object.entries(ARMS).map(([k, v]) => [k, v, k]).concat([
  ["hanging arms", [[-0.3, -0.15], [-0.3, 0.15], [0.3, -0.15], [0.3, 0.15]], ""],
  ["arms up, spread", [[-0.42, -0.85], [-0.5, -1.15], [0.42, -0.85], [0.5, -1.15]], "up"],
  ["hands clasped up", [[-0.25, -0.9], [-0.05, -1.2], [0.25, -0.9], [0.05, -1.2]], "up"],
  ["hands on head, wide", [[-0.6, -0.7], [-0.25, -0.95], [0.6, -0.7], [0.25, -0.95]], "head"],
  ["arms crossed", [[-0.3, -0.2], [0.15, -0.3], [0.3, -0.2], [-0.15, -0.3]], ""],
]);
let bad = 0;
for (const [name, arms, want] of cases) {
  const got = Object.keys(ARMS).filter(q => doing(q, lms(arms))).join(",");
  console.log((got === want ? "ok  " : "FAIL") + " " + name.padEnd(20) + " -> " + (got || "(none)"));
  if (got !== want) bad++;
}
console.log(bad ? `${bad} FAILED` : "ALL OK");
process.exitCode = bad ? 1 : 0;
