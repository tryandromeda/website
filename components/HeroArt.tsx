const palette = ["#321b15", "#492318", "#71341d", "#a84b22", "#d46126", "#ef772d", "#ffa24f", "#ffd4a1"];
const glyphs = ".·:;+=*x%#@";
const columns = 112;
const rows = 49;

function createGalaxy() {
  const layers = palette.map((color) => ({ color, x: [] as number[], y: [] as number[], text: "" }));
  const stars: { x: number; y: number; size: number }[] = [];
  let seed = 1931;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const x = 8 * column + 4;
      const y = 11 * row + 18;
      const deltaX = x - 510;
      const deltaY = y - 270;
      const along = 0.9 * deltaX - 0.436 * deltaY;
      const across = (0.436 * deltaX + 0.9 * deltaY) / 0.48;
      const radius = Math.hypot(along, across);
      const armPhase = 2 * Math.atan(across / along) - radius * 0.021;
      const arm = Math.pow(0.5 + 0.5 * Math.cos(armPhase), 5);
      const outerArm = Math.pow(0.5 + 0.5 * Math.cos(armPhase + 1.15), 9) * 0.42;
      const core = Math.exp(-Math.pow(radius / 86, 1.55));
      const falloff = Math.exp(-Math.pow(radius / 390, 2.4));
      const knots = 0.8 + 0.2 * Math.sin(along * 0.058 + Math.sin(across * 0.05));
      const dustOffset = (across - 34 + along * 0.09) / 19;
      const dust = 1 - 0.32 * Math.exp(-(dustOffset * dustOffset));
      const brightness = (core * 1.08 + (0.12 + arm * 0.63 + outerArm) * falloff * knots) * dust;
      const noise = random();
      if (brightness < 0.07 + noise * 0.17) {
        if (noise > 0.988) stars.push({ x, y, size: noise > 0.997 ? 4 : 1 });
        continue;
      }

      const strength = Math.min(1, brightness * (0.65 + noise * 0.54));
      const hue = 1 + strength * 5 + core * 2 + Math.sin(along * 0.019) * 0.65;
      const layer = layers[Math.min(palette.length - 1, Math.max(0, Math.floor(hue)))];
      layer.x.push(x);
      layer.y.push(y);
      layer.text += glyphs[Math.min(glyphs.length - 1, Math.floor(strength * glyphs.length))];
    }
  }
  return { layers, stars };
}

const galaxy = createGalaxy();

export function HeroArt() {
  return (
    <div class="galaxy-art" aria-hidden="true">
      <svg viewBox="0 0 900 570" focusable="false">
        <defs>
          <radialGradient id="galaxy-halo">
            <stop stop-color="#ff731f" stop-opacity=".33" />
            <stop offset=".26" stop-color="#d24c16" stop-opacity=".22" />
            <stop offset=".66" stop-color="#9c2a15" stop-opacity=".09" />
            <stop offset="1" stop-color="#9c2a15" stop-opacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="510" cy="270" rx="385" ry="174" transform="rotate(-26 510 270)" fill="url(#galaxy-halo)" />
        <g class="galaxy-stars" fill="#eead76" stroke="#eead76">
          {galaxy.stars.map(({ x, y, size }) => size > 1
            ? <path key={`${x}-${y}`} d={`M${x - size} ${y}h${size * 2}m-${size} -${size}v${size * 2}`} opacity=".55" />
            : <circle key={`${x}-${y}`} cx={x} cy={y} r={size} opacity=".3" stroke="none" />)}
        </g>
        <g class="galaxy-glyphs" font-size="11">
          {galaxy.layers.map(({ color, x, y, text }) => (
            <text key={color} fill={color} x={x.join(" ")} y={y.join(" ")}>{text}</text>
          ))}
        </g>
      </svg>
      <canvas hidden />
    </div>
  );
}
