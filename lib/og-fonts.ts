import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Brand fonts for build-time social images (OFL-licensed, stored in assets/og).
 * Read once at module scope so the image routes stay statically prerendered
 * under Cache Components (I/O inside the handler would make them dynamic).
 */
function load(file: string) {
  return readFile(join(process.cwd(), "assets/og", file));
}

const [display, regular, semibold] = await Promise.all([
  load("bricolage-800.ttf"),
  load("inter-400.ttf"),
  load("inter-600.ttf"),
]);

const fonts = [
  { name: "Bricolage", data: display, weight: 800 as const, style: "normal" as const },
  { name: "Inter", data: regular, weight: 400 as const, style: "normal" as const },
  { name: "Inter", data: semibold, weight: 600 as const, style: "normal" as const },
];

export async function loadOgFonts() {
  return fonts;
}
