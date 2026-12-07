import { readTextFileSync } from "andromeda:fs";

const path = decodeURIComponent(new URL("../public/andromeda.svg", import.meta.url).pathname);
const artwork = readTextFileSync(path).replace(
  "<svg ",
  '<svg preserveAspectRatio="xMaxYMax slice" focusable="false" ',
);

export function HeroArt() {
  return <div class="hero-art" aria-hidden="true" dangerouslySetInnerHTML={{ __html: artwork }} />;
}
