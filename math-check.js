// Self-check for the sums of Algebra and Rekenrace in public/index.html (run: node math-check.js): solves every sum by brute force and compares.
const src = require("fs").readFileSync(__dirname + "/public/index.html", "utf8").replace(/\r/g, "");
eval([src.match(/const rnd = [\s\S]*?\nfunction mathSum[\s\S]*?\n}\n/)[0], src.match(/function quickSum[\s\S]*?\n}\n/)[0].replace("function quickSum", "globalThis.quickSum = function"), src.match(/const oneOf = .*\n/)[0]].join("\n").replace(/const /g, "var ").replace("function mathSum", "globalThis.mathSum = function"));
const js = s => s.replace(/−/g, "-").replace(/×/g, "*").replace(/ : /g, " / ").replace(/(\d+)% van (\d+)/, "$1 * $2 / 100").replace(/(\d)y/g, "$1*y").replace(/-y/g, "-1*y"), ask = s => s.replace("Hoeveel is ", "").replace("?", "");
for (let i = 0; i < 20000; i++) {
  const s = mathSum(1 + i % 3), found = new Set();
  {
    const f = new Function("x", "y", `return [${s.eq.split(" en ").map(e => e.split("=").map(js).join("===")).join("&&")}, ${js(ask(s.ask))}]`);
    const two = s.eq.includes("x");
    for (let y = -20; y <= 20; y++) for (let x = two ? -20 : 0; x <= (two ? 20 : 0); x++) { const [ok, v] = f(x, y); if (ok) found.add(v); }
  }
  if (found.size !== 1 || !found.has(s.n) || !Number.isInteger(s.n)) throw new Error(JSON.stringify([s, [...found]]));
}
for (let i = 0; i < 6000; i++) { const s = quickSum(i % 3); if (eval(js(s.eq)) !== s.n || !Number.isInteger(s.n) || s.n < 1) throw new Error(JSON.stringify(s)); }
console.log("ALL OK", [1, 2, 3].map(l => { const s = mathSum(l); return `${s.eq} | ${s.ask} ${s.n} | ${s.how}`; }));
