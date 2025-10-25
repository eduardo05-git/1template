// Optional stub to avoid console warnings when particles.js is not included in the demo
// This defines a minimal no-op `particlesJS` API so the main script can call it safely.
if (typeof window !== 'undefined') {
  if (typeof window.particlesJS === 'undefined') {
    window.particlesJS = function () { /* no-op stub */ };
  }
  if (typeof window.pJSDom === 'undefined') {
    window.pJSDom = [];
  }
}
