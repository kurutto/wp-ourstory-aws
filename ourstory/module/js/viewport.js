const listeners = new Set();

let viewport = {
  width: window.innerWidth,
  height: window.innerHeight,
};

function update(...extraArgs) {
  viewport = {
    width: window.innerWidth,
    height: window.innerHeight,
  };
  for (const cb of listeners) cb(viewport, ...extraArgs);
}

window.addEventListener("resize", update);
window.addEventListener("orientationchange", update);

export function getViewport() {
  return viewport;
}

export function onViewportChange(cb, ...extraArgs) {
  listeners.add(cb);
  cb(viewport);
  return () => listeners.delete(cb, ...extraArgs);
}
