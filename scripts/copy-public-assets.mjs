import { copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const imagesDirectory = join(root, "public", "images");

const assets = [
  ["AI_Outbound_architecture_globale.png", "AI_Outbound_architecture_globale.png"],
  ["diagramme_de_sequence.png", "diagramme_de_sequence.png"],
  ["finorix-report-routing.png", "finorix-report-routing.png"],
  ["Aymen_picture.png", "Aymen_picture.png"],
  ["aymen_portfolio_icon.png", "aymen_portfolio_icon.png"],
];

await mkdir(imagesDirectory, { recursive: true });
await Promise.all(
  assets.map(([source, destination]) =>
    copyFile(join(root, source), join(imagesDirectory, destination)),
  ),
);

console.log(`Copied ${assets.length} portfolio images to public/images.`);
