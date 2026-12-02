import { readFile, writeFile } from "node:fs/promises";
import { globSync } from "node:fs";

// Make the folder's double-click entry point work without a web server.
const pages = {};
for (const file of globSync("out/**/index.html")) {
  const route = file.replaceAll("\\", "/").slice(3).replace(/index\.html$/, "");
  if (route === "/404/") continue;
  pages[route] = await readFile(file, "utf8");
}
function portableLink(path) {
  const [route, hash] = path.split("#");
  if (route in pages) return (route === "/" ? "index.html" : "index.html?view=" + encodeURIComponent(route)) + (hash ? "#" + hash : "");
  return "out" + path;
}
for (const route of Object.keys(pages)) {
  pages[route] = pages[route].replace(/(src|href)="(\/[^"]*)"/g, (_, key, path) => key + '="' + portableLink(path) + '"');
}
const documents = JSON.stringify(pages).replaceAll("<", "\\u003c");
await writeFile("index.html", `<!doctype html><html lang="en"><meta charset="utf-8"><title>Sangamesh Gulle</title><script>
const pages = ${documents};
const requested = new URLSearchParams(location.search).get("view");
document.open(); document.write(pages[requested] || pages["/"]); document.close();
</script></html>`);

