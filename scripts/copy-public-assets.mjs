import { copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const publicDirectory = join(root, "public");
const imagesDirectory = join(publicDirectory, "images");

const assets = [
  ["AI_Outbound_architecture_globale.png", "images/AI_Outbound_architecture_globale.png"],
  ["diagramme_de_sequence.png", "images/diagramme_de_sequence.png"],
  ["finorix-report-routing.png", "images/finorix-report-routing.png"],
  ["Aymen_picture.png", "images/Aymen_picture.png"],
  ["aymen_portfolio_icon.png", "images/aymen_portfolio_icon.png"],
  ["aymen-portfolio-icon.ico", "favicon.ico"],
];

await mkdir(imagesDirectory, { recursive: true });
await Promise.all(
  assets.map(([source, destination]) =>
    copyFile(join(root, source), join(publicDirectory, destination)),
  ),
);

console.log(`Copied ${assets.length} portfolio assets into public.`);
