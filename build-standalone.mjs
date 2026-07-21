import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));

const readText = (name) => readFile(join(root, name), "utf8");
const dataUri = async (name, mime) => {
  const data = await readFile(join(root, name));
  return `data:${mime};base64,${data.toString("base64")}`;
};

const [sourceHtml, sourceCss, sourceJs, garden, curtain, customMonogram, envelopeFront] = await Promise.all([
  readText("index.html"),
  readText("styles.css"),
  readText("app.js"),
  dataUri("assets/wedding-garden.webp", "image/webp"),
  dataUri("assets/pearl-curtain.webp", "image/webp"),
  dataUri("assets/custom-monogram.png", "image/png"),
  dataUri("assets/envelope-front.jpeg", "image/jpeg"),
]);

const css = sourceCss
  .replaceAll('url("assets/wedding-garden.webp")', `url("${garden}")`)
  .replaceAll('url("assets/pearl-curtain.webp")', `url("${curtain}")`);

const safeJs = sourceJs.replaceAll("</script", "<\\/script");
const html = sourceHtml
  .replace(/\s*<link rel="preload"[^>]+>\s*/g, "\n")
  .replace(
    '<link rel="icon" href="assets/custom-monogram.png" type="image/png" />',
    `<link rel="icon" href="${customMonogram}" type="image/png" />`,
  )
  .replace('src="assets/envelope-front.jpeg"', `src="${envelopeFront}"`)
  .replaceAll('src="assets/custom-monogram.png"', `src="${customMonogram}"`)
  .replace('<link rel="stylesheet" href="styles.css" />', `<style>\n${css}\n</style>`)
  .replace('<script src="app.js"></script>', `<script>\n${safeJs}\n</script>`);

const output = join(root, "Ziyaad-Nameera-Invitation-OPEN-ME.html");
await writeFile(output, html);
console.log(output);
