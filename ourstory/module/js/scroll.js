let scrollY = window.scrollY;
const listeners = new Set();

function update(...extraArgs) {
  scrollY = window.scrollY;
  listeners.forEach((cb) => cb(scrollY, ...extraArgs));
}

window.addEventListener("resize", update);
window.addEventListener("orientationchange", update);
window.addEventListener("scroll", update);

export function getScrollY() {
  return scrollY;
}

export function onScrollChange(cb, ...extraArgs) {
  listeners.add(cb);
  cb(scrollY, ...extraArgs);
  return () => listeners.delete(cb);
}
