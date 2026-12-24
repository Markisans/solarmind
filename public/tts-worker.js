/**
 * SolarMind Council v7.5.3 — Dedicated Offline TTS Web Worker
 * Strictly serialized FIFO queue so Piper ONNX Runtime never collides or saturates CPU/RAM during scroll.
 */

var TTS_PACK_CACHE_NAME = "solarmind-tts-packs-v1";
var TTS_RUNTIME_URLS = {
  ortJs: "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.17.1/dist/ort.min.js",
  ortWasm: "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.17.1/dist/ort-wasm-simd.wasm",
  phonJs: "https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize.js",
  phonWasm: "https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize.wasm",
  phonData: "https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize.data"
};

var sessions = {};
var runtimeLoaded = false;
var phonWasmBuf = null;
var phonDataBuf = null;
var phonWasmUrl = "";
var phonDataUrl = "";
var jobChain = Promise.resolve();

function encodeFloat32ToWavBuffer(samples, sampleRate) {
  var len = samples.length;
  var buf = new ArrayBuffer(44 + len * 2);
  var dv = new DataView(buf);
  var writeStr = function(off, str) {
    for (var i = 0; i < str.length; i++) dv.setUint8(off + i, str.charCodeAt(i));
  };
  writeStr(0, "RIFF");
  dv.setUint32(4, 36 + len * 2, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  dv.setUint32(16, 16, true);
  dv.setUint16(20, 1, true);
  dv.setUint16(22, 1, true);
  dv.setUint32(24, sampleRate, true);
  dv.setUint32(28, sampleRate * 2, true);
  dv.setUint16(32, 2, true);
  dv.setUint16(34, 16, true);
  writeStr(36, "data");
  dv.setUint32(40, len * 2, true);
  var off = 44;
  for (var i = 0; i < len; i++, off += 2) {
    var s = Math.max(-1, Math.min(1, samples[i]));
    dv.setInt16(off, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
  }
  return buf;
}

async function ensureRuntime(cache) {
  if (runtimeLoaded) return;
  var [ortJsR, ortWasmR, phonJsR, phonWasmR, phonDataR] = await Promise.all([
    cache.match(TTS_RUNTIME_URLS.ortJs),
    cache.match(TTS_RUNTIME_URLS.ortWasm),
    cache.match(TTS_RUNTIME_URLS.phonJs),
    cache.match(TTS_RUNTIME_URLS.phonWasm),
    cache.match(TTS_RUNTIME_URLS.phonData)
  ]);
  if (!ortJsR || !ortWasmR || !phonJsR || !phonWasmR || !phonDataR) {
    throw new Error("Offline TTS runtime not cached yet");
  }

  if (typeof self.ort === "undefined") {
    var ortUrl = URL.createObjectURL(await ortJsR.blob());
    try { importScripts(ortUrl); } finally { URL.revokeObjectURL(ortUrl); }
  }
  if (typeof self.createPiperPhonemize === "undefined") {
    var phonJsUrl = URL.createObjectURL(await phonJsR.blob());
    try { importScripts(phonJsUrl); } finally { URL.revokeObjectURL(phonJsUrl); }
  }

  var ortWasmUrl = URL.createObjectURL(await ortWasmR.blob());
  phonWasmBuf = await phonWasmR.arrayBuffer();
  phonDataBuf = await phonDataR.arrayBuffer();
  phonWasmUrl = URL.createObjectURL(new Blob([phonWasmBuf], { type: "application/wasm" }));
  phonDataUrl = URL.createObjectURL(new Blob([phonDataBuf], { type: "application/octet-stream" }));

  self.ort.env.wasm.numThreads = 1;
  self.ort.env.wasm.wasmPaths = { "ort-wasm-simd.wasm": ortWasmUrl, "ort-wasm.wasm": ortWasmUrl };
  runtimeLoaded = true;
}

async function ensureLangSession(lang, hfBase) {
  if (sessions[lang]) return sessions[lang];
  var cache = await caches.open(TTS_PACK_CACHE_NAME);
  await ensureRuntime(cache);
  var [onnxR, cfgR] = await Promise.all([
    cache.match(hfBase + ".onnx"),
    cache.match(hfBase + ".onnx.json")
  ]);
  if (!onnxR || !cfgR) throw new Error("Voice model not cached for " + lang);
  var cfg = await cfgR.json();
  var modelBytes = new Uint8Array(await onnxR.arrayBuffer());
  var session = await self.ort.InferenceSession.create(modelBytes, { executionProviders: ["wasm"] });
  sessions[lang] = { session: session, cfg: cfg };
  return sessions[lang];
}

async function synthesizeInWorker(lang, hfBase, text) {
  var ctx = await ensureLangSession(lang, hfBase);
  var cfg = ctx.cfg;
  var voiceCode = (cfg.espeak && cfg.espeak.voice) || lang;

  var phonemeIds = await new Promise(function(resolve, reject) {
    var collected = [];
    self.createPiperPhonemize({
      wasmBinary: phonWasmBuf.slice(0),
      getPreloadedPackage: function() { return phonDataBuf.slice(0); },
      print: function(line) {
        try {
          var obj = JSON.parse(line);
          if (obj && Array.isArray(obj.phoneme_ids)) collected = collected.concat(obj.phoneme_ids);
        } catch (_) {}
      },
      printErr: function() {},
      locateFile: function(p) {
        if (p.endsWith(".wasm")) return phonWasmUrl;
        if (p.endsWith(".data")) return phonDataUrl;
        return p;
      }
    }).then(function(mod) {
      mod.callMain(["-l", voiceCode, "--input", JSON.stringify([{ text: text }]), "--espeak_data", "/espeak-ng-data"]);
      resolve(collected);
    }).catch(reject);
  });

  if (!phonemeIds || phonemeIds.length === 0) return null;
  var inputIds = new BigInt64Array(phonemeIds.map(function(n) { return BigInt(n); }));
  var inputLen = new BigInt64Array([BigInt(phonemeIds.length)]);
  var inf = cfg.inference || {};
  var scales = new Float32Array([Number(inf.noise_scale) || 0.667, Number(inf.length_scale) || 1.0, Number(inf.noise_w) || 0.8]);

  var feeds = {
    input: new self.ort.Tensor("int64", inputIds, [1, phonemeIds.length]),
    input_lengths: new self.ort.Tensor("int64", inputLen, [1]),
    scales: new self.ort.Tensor("float32", scales, [3])
  };
  if (cfg.num_speakers && cfg.num_speakers > 1) {
    feeds.sid = new self.ort.Tensor("int64", new BigInt64Array([0n]), [1]);
  }
  var out = await ctx.session.run(feeds);
  var audioTensor = out.output || out[Object.keys(out)[0]];
  var sr = (cfg.audio && cfg.audio.sample_rate) || 22050;
  return encodeFloat32ToWavBuffer(audioTensor.data, sr);
}

async function processJob(msg) {
  var reqId = msg.reqId;
  try {
    if (msg.type === "synth") {
      var wavBuf = await synthesizeInWorker(msg.lang, msg.hfBase, msg.text);
      if (!wavBuf) {
        self.postMessage({ reqId: reqId, ok: false, error: "Empty audio output" });
        return;
      }
      self.postMessage({ reqId: reqId, ok: true, wavBuffer: wavBuf }, [wavBuf]);
      return;
    }
    if (msg.type === "unload") {
      delete sessions[msg.lang];
      self.postMessage({ reqId: reqId, ok: true });
      return;
    }
  } catch (err) {
    self.postMessage({ reqId: reqId, ok: false, error: (err && err.message) || "Worker TTS error" });
  }
}

self.onmessage = function(ev) {
  var msg = ev.data || {};
  // Strictly serialize every worker job to prevent concurrent ONNX session.run() freezes
  jobChain = jobChain.then(function() { return processJob(msg); });
};
