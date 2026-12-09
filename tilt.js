(function () {
  var nodes = document.querySelectorAll(".hero-leaves, .invite-leaves");
  if (!nodes.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var origin = null;
  var targetX = 0;
  var targetY = 0;
  var x = 0;
  var y = 0;
  var listening = false;
  var running = false;
  var shift = 36;

  function clamp(value) {
    return Math.max(-1, Math.min(1, value));
  }

  function onOrientation(event) {
    if (event.gamma == null || event.beta == null) return;
    if (!origin) origin = { g: event.gamma, b: event.beta };
    targetX = clamp((event.gamma - origin.g) / 22);
    targetY = clamp((event.beta - origin.b) / 22);
    if (!running) {
      running = true;
      window.requestAnimationFrame(frame);
    }
  }

  function frame() {
    x += (targetX - x) * 0.12;
    y += (targetY - y) * 0.12;
    var transform =
      "translate3d(" + (x * shift).toFixed(2) + "px, " + (y * shift).toFixed(2) + "px, 0) rotate(" + (x * 4).toFixed(2) + "deg)";
    nodes.forEach(function (node) {
      node.style.transform = transform;
    });
    window.requestAnimationFrame(frame);
  }

  function listen() {
    if (listening) return;
    listening = true;
    window.addEventListener("deviceorientation", onOrientation);
  }

  function enable() {
    var orientation = window.DeviceOrientationEvent;
    if (orientation && typeof orientation.requestPermission === "function") {
      orientation.requestPermission().then(function (state) {
        if (state === "granted") listen();
      }).catch(function () {});
      return;
    }
    listen();
  }

  listen();
  window.addEventListener("touchend", enable, { once: true });
})();
