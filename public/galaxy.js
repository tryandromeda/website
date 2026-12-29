const hero = document.querySelector(".landing-hero");
const galaxy = hero?.querySelector(".galaxy-art");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (galaxy) animateGalaxy(hero, galaxy);

function animateGalaxy(hero, galaxy) {
  const svg = galaxy.querySelector("svg");
  const glyphs = galaxy.querySelector(".galaxy-glyphs");
  const canvas = galaxy.querySelector("canvas");
  const context = canvas.getContext("2d");
  if (!context) return;

  const { width, height } = svg.viewBox.baseVal;
  const { fontSize, fontFamily } = getComputedStyle(glyphs);
  const layers = Array.from(glyphs.querySelectorAll("text"), (layer) => {
    const positionsX = layer.x.baseVal;
    const positionsY = layer.y.baseVal;
    return {
      color: layer.getAttribute("fill"),
      particles: Array.from(layer.textContent, (character, index) => ({
        character,
        x: positionsX.getItem(index).value,
        y: positionsY.getItem(index).value,
        offsetX: 0,
        offsetY: 0,
      })),
    };
  });

  let bounds;
  let pointer;
  let frame = 0;
  let lastTime;

  function queueFrame() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function clearPointer() {
    if (!pointer) return;
    pointer = undefined;
    queueFrame();
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = undefined;
    pointer = undefined;
    canvas.hidden = true;
    galaxy.classList.remove("is-animating");
    for (const { particles } of layers) {
      for (const particle of particles) {
        particle.offsetX = 0;
        particle.offsetY = 0;
      }
    }
  }

  function draw(time) {
    frame = 0;
    const elapsed = lastTime === undefined ? 16 : Math.min(time - lastTime, 50);
    const ease = 1 - Math.exp(-elapsed / (pointer ? 52 : 110));
    lastTime = time;

    const density = Math.min(window.devicePixelRatio || 1, 2);
    const pixelWidth = Math.max(1, Math.round(bounds.width * density));
    const pixelHeight = Math.max(1, Math.round(bounds.height * density));
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    context.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0);
    context.clearRect(0, 0, width, height);
    context.font = `${fontSize} ${fontFamily}`;

    let moving = false;
    let displaced = false;
    for (const { color, particles } of layers) {
      context.fillStyle = color;
      for (const particle of particles) {
        let targetX = 0;
        let targetY = 0;
        if (pointer) {
          const deltaX = particle.x - pointer.x;
          const deltaY = particle.y - pointer.y;
          const distanceSquared = deltaX * deltaX + deltaY * deltaY;
          if (distanceSquared < pointer.radius * pointer.radius) {
            const distance = Math.sqrt(distanceSquared);
            const falloff = 1 - distance / pointer.radius;
            const force = (pointer.radius * 0.62 * falloff * falloff) / Math.max(distance, 8);
            targetX = (deltaX * 0.85 - deltaY * 0.66) * force;
            targetY = (deltaY * 0.85 + deltaX * 0.66) * force;
          }
        }
        particle.offsetX += (targetX - particle.offsetX) * ease;
        particle.offsetY += (targetY - particle.offsetY) * ease;
        moving ||= Math.abs(targetX - particle.offsetX) + Math.abs(targetY - particle.offsetY) > 0.18;
        const offset = Math.abs(particle.offsetX) + Math.abs(particle.offsetY);
        displaced ||= offset > 0.18;
        const x = particle.x + particle.offsetX;
        const y = particle.y + particle.offsetY;
        context.fillText(particle.character, x, y);
        if (offset > 1) {
          context.fillStyle = "#ffab5c";
          context.globalAlpha = Math.min(0.85, offset / 37);
          context.fillText(particle.character, x, y);
          context.globalAlpha = 1;
          context.fillStyle = color;
        }
      }
    }

    if (!displaced && !moving) {
      stop();
      return;
    }
    canvas.hidden = false;
    galaxy.classList.add("is-animating");
    if (moving) queueFrame();
    else lastTime = undefined;
  }

  hero.addEventListener("pointermove", (event) => {
    if (reducedMotion.matches || event.pointerType !== "mouse") return;

    bounds = svg.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
      clearPointer();
      return;
    }
    const units = width / bounds.width;
    pointer = {
      x: (event.clientX - bounds.left) * units,
      y: (event.clientY - bounds.top) * units,
      radius: Math.min(220, 96 * units),
    };
    queueFrame();
  }, { passive: true });

  hero.addEventListener("pointerleave", clearPointer);
  window.addEventListener("resize", stop);
  window.addEventListener("blur", clearPointer);
  reducedMotion.addEventListener("change", stop);
}
