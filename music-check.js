// node music-check.js: every tune must be readable, in range and end on a whole bar, and every game must have one
import("./public/music.js").then(({ TUNES, TUNE_OF, parse, freq }) => {
  let bad = 0; const fail = m => { bad++; console.log("FAIL", m); };
  for (const [k, T] of Object.entries(TUNES)) {
    const n = parse(T), len = n.reduce((a, x) => a + x[1], 0);
    if (Math.abs(len / T.bar - Math.round(len / T.bar)) > 1e-9) fail(`${k}: ${len} beats is no whole number of bars of ${T.bar}`);
    for (const [x, d] of n) if (!(d > 0) || (x !== "-" && !(freq(x) > 150 && freq(x) < 900))) fail(`${k}: ${x}:${d}`);
    for (const r of T.bass.split(" ")) freq(r + "3");
    if (T.bass.split(" ").length !== Math.round(len / T.bar)) console.log(`note ${k}: ${T.bass.split(" ").length} chords for ${len / T.bar} bars`);
  }
  for (const [g, t] of Object.entries(TUNE_OF)) if (!TUNES[t]) fail(g);
  if (new Set(Object.values(TUNE_OF)).size !== 24) fail("two games share a tune");
  console.log(bad ? "FAILED" : "ALL OK"); process.exitCode = bad ? 1 : 0;
});
