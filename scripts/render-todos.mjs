// Renderiza todos los videos (o los indicados) a out/<id>.mp4
// Uso: npm run videos            |  npm run videos -- 08-restaurantes 09-salones-y-barberias
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const guiones = JSON.parse(readFileSync(new URL("../src/videos/guiones.json", import.meta.url), "utf8"));
const pedidos = process.argv.slice(2);
for (const g of guiones) {
  if (pedidos.length && !pedidos.includes(g.id)) continue;
  console.log(`\n▶ ${g.id}`);
  execFileSync("npx", ["remotion", "render", `v${g.id}`, `out/${g.id}.mp4`, "--log=error"], { stdio: "inherit" });
}
