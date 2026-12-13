import { useEffect, useSyncExternalStore } from 'react';

let cached: boolean | undefined;

const SOFTWARE_RENDERER = /swiftshader|llvmpipe|softpipe|software|basic render/i;

/**
 * Should the decorative WebGL backgrounds run on this device?
 *
 * Asks the browser for a context with `failIfMajorPerformanceCaveat`, which fails when
 * WebGL would be software-rendered (no usable GPU, blocklisted drivers, remote desktops,
 * VMs). Software-rendered shaders drop the page to a few frames per second, so on those
 * devices the page is simply shown without them.
 *
 * Override for debugging: `?fx=on` forces them on, `?fx=off` forces them off.
 */
export function webglEffectsAllowed(): boolean {
  if (cached !== undefined) return cached;
  const forced = new URLSearchParams(window.location.search).get('fx');
  if (forced === 'on') return (cached = true);
  if (forced === 'off') return (cached = false);
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ??
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true });
    cached = Boolean(gl);
    if (gl) {
      // Some software rasterizers pass the caveat check, so also look at the renderer name.
      const ctx = gl as WebGLRenderingContext;
      const info = ctx.getExtension('WEBGL_debug_renderer_info');
      const renderer = info ? String(ctx.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
      if (SOFTWARE_RENDERER.test(renderer)) cached = false;
      ctx.getExtension('WEBGL_lose_context')?.loseContext();
    }
  } catch {
    cached = false;
  }
  return cached;
}

/* ---------- a slow device switches the effects off ---------- */

const SLOW_KEY = 'fx-slow-until';
const WEEK = 7 * 24 * 3600 * 1000;
let tooSlow = false;
try {
  tooSlow = Number(localStorage.getItem(SLOW_KEY) ?? 0) > Date.now();
} catch {
  /* private mode: no memory between visits, the check just runs again */
}
const listeners = new Set<() => void>();
let watching = false;

function markSlow() {
  tooSlow = true;
  document.documentElement.dataset.fx = 'off';
  try {
    localStorage.setItem(SLOW_KEY, String(Date.now() + WEEK));
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

/**
 * Some phones pass the software-rendering check and still cannot keep the shaders smooth. Once the page has settled,
 * count real frames for two seconds, and again a moment later; under 20 a second both times means the backgrounds go
 * (the still image stays) and the verdict is kept for a week, so the next visit does not even start them.
 */
export function watchFrameRate() {
  if (watching || tooSlow) return;
  watching = true;
  let slowSamples = 0;
  window.setTimeout(function sample() {
    if (document.hidden) return void window.setTimeout(sample, 1500); // not while the tab is in the background
    let frames = 0;
    const start = performance.now();
    const tick = (now: number) => {
      frames += 1;
      if (now - start < 2000) return void requestAnimationFrame(tick);
      if (document.hidden) return void window.setTimeout(sample, 1500);
      if ((frames * 1000) / (now - start) >= 20) return; // smooth: leave the effects on
      // one slow stretch can be a video starting or pictures decoding; it takes two in a row to switch them off
      if (++slowSamples >= 2) markSlow();
      else window.setTimeout(sample, 1500);
    };
    requestAnimationFrame(tick);
  }, 3500);
}

/** Should the backgrounds run right now? Re-evaluates when the frame-rate check turns them off. */
export function useEffectsAllowed(): boolean {
  const allowed = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => !tooSlow,
    () => true,
  );
  const ok = allowed && webglEffectsAllowed();
  useEffect(() => {
    if (ok) watchFrameRate();
  }, [ok]);
  return ok;
}
