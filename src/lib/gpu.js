// Detects devices without GPU-accelerated WebGL (software renderers such as
// SwiftShader / llvmpipe). Rendering the 3D character there saturates the main
// thread, so the site falls back to the lightweight static hero instead.
let cached;

export function hasHardwareWebGL() {
  if (cached !== undefined) return cached;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (!gl) return (cached = false);
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    cached = !/swiftshader|llvmpipe|software|basic render/i.test(renderer);
  } catch {
    cached = false;
  }
  return cached;
}

// The 3D character is only shown on large screens with a real GPU.
export function can3D() {
  const ok = window.innerWidth > 1024 && hasHardwareWebGL();
  document.documentElement.classList.toggle("no-3d", window.innerWidth > 1024 && !ok);
  return ok;
}
