export type PerfTier = "high" | "medium" | "low";

const SOFTWARE_GPU_RE = /swiftshader|llvmpipe|software|microsoft basic render|lavapipe|mesa offscreen/i;

/** Detect whether the browser is using a software/CPU rasterizer instead of hardware GPU. */
function isSoftwareRenderer(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext("experimental-webgl", { failIfMajorPerformanceCaveat: true });
    if (!gl || !("getExtension" in gl)) return true;

    const webgl = gl as WebGLRenderingContext;
    const dbg = webgl.getExtension("WEBGL_debug_renderer_info");
    if (dbg) {
      const renderer = String(webgl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || "");
      if (SOFTWARE_GPU_RE.test(renderer)) return true;
    }
    return false;
  } catch {
    return false;
  }
}

/** Classify device animation capability from CPU cores, RAM, Save-Data, and GPU renderer. */
export function detectPerfTier(): PerfTier {
  if (typeof navigator === "undefined") return "high";

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };

  if (nav.connection?.saveData) return "low";

  const cores = nav.hardwareConcurrency ?? 8;
  const memory = nav.deviceMemory ?? 8;

  if (cores <= 2 || memory <= 2 || isSoftwareRenderer()) {
    return "low";
  }
  if (cores <= 4 || memory <= 4) {
    return "medium";
  }
  return "high";
}

/** Apply `data-perf="high" | "medium" | "low"` to `<html>`. */
export function applyPerfTier(): PerfTier {
  const tier = detectPerfTier();
  if (typeof document !== "undefined") {
    document.documentElement.dataset.perf = tier;
  }
  return tier;
}
