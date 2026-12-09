// Builds a single-file preview page (preview.html) from the real site.
import { execSync } from "node:child_process";
import fs from "node:fs";
execSync(
  "npx vite build --mode preview --outDir .preview --assetsInlineLimit 100000000",
  { stdio: "ignore" },
);
const dir = ".preview/assets",
  files = fs.readdirSync(dir);
const read = (ext) =>
  fs.readFileSync(`${dir}/${files.find((f) => f.endsWith(ext))}`, "utf8");
let js = read(".js"),
  css = read(".css");
for (const f of fs.readdirSync("public/brand"))
  js = js
    .split(`./brand/${f}`)
    .join(
      `data:image/png;base64,${fs.readFileSync(`public/brand/${f}`).toString("base64")}`,
    );
js = js.split("./videos/").join("videos/").split("./photos/").join("photos/");
fs.writeFileSync(
  "preview.html",
  `<title>SIMPLE Flowers</title>
<style>${css}
:root{color-scheme:light}</style>
<div id="root"></div>
<script type="module">${js.replace(/<\/script/gi, "<\\/script")}</script>`,
);
