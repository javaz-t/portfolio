import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Assets for build-time social images: brand fonts (OFL-licensed, assets/og)
 * and the square portrait. Read once at module scope so the image routes stay
 * statically prerendered under Cache Components (I/O inside the handler would
 * make them dynamic).
 */
function load(file: string) {
  return readFile(join(process.cwd(), "assets", file));
}

const [display, regular, semibold, portrait] = await Promise.all([
  load("og/bricolage-800.ttf"),
  load("og/inter-400.ttf"),
  load("og/inter-600.ttf"),
  load("portrait-square.jpg"),
]);

const fonts = [
  { name: "Bricolage", data: display, weight: 800 as const, style: "normal" as const },
  { name: "Inter", data: regular, weight: 400 as const, style: "normal" as const },
  { name: "Inter", data: semibold, weight: 600 as const, style: "normal" as const },
];

export async function loadOgFonts() {
  return fonts;
}

/** Square portrait as a data URL for <img> inside ImageResponse. */
export const ogPortrait = `data:image/jpeg;base64,${portrait.toString("base64")}`;
