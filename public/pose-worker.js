// Live body tracking off the main thread: the model needs ~35 ms a frame, which would otherwise stall the TV's drawing.
// index.html sends the model options first, then one camera frame (ImageBitmap) at a time; we answer with the landmarks.
import { PoseLandmarker } from "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.3.0/vision_bundle.mjs";
const WASM = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.3.0/wasm";
// a module worker has no importScripts(): load the ES-module build of MediaPipe's wasm loader ourselves
self.import = async u => { self.ModuleFactory = (await import(u)).default; };
const fs = { wasmLoaderPath: `${WASM}/vision_wasm_module_internal.js`, wasmBinaryPath: `${WASM}/vision_wasm_module_internal.wasm` };
let pose;
onmessage = async ({ data }) => {
  if (data.opts) {
    const make = d => PoseLandmarker.createFromOptions(fs, { ...data.opts, baseOptions: { ...data.opts.baseOptions, delegate: d }, canvas: new OffscreenCanvas(1, 1) });
    try { pose = await make("GPU").catch(() => make("CPU")); postMessage({ ready: true }); }
    catch (e) { postMessage({ error: String(e?.message || e) }); }
    return;
  }
  let lms = [];
  try { lms = pose.detectForVideo(data.bmp, data.ts).landmarks || []; } catch { /* one bad frame: answer empty, keep going */ }
  data.bmp.close();
  postMessage({ lms });
};
