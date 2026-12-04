// Comprime as fotos grandes do build (dist/images) depois do `vite build`.
// Assim, fotos enviadas direto da câmera pelo Pages CMS não deixam o site pesado.
// Só mexe na cópia publicada: os arquivos originais do repositório ficam intactos.
import { readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = "dist/images";
const MAX_SIDE = 1600;
const MIN_BYTES = 450 * 1024; // arquivos menores que isso já estão otimizados

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.warn("[optimize-images] 'sharp' não instalado: pulando compressão de imagens.");
  process.exit(0);
}

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

let saved = 0;
for await (const file of walk(ROOT)) {
  const ext = path.extname(file).toLowerCase();
  if (![".jpg", ".jpeg", ".png", ".webp"].includes(ext)) continue;

  const { size } = await stat(file);
  if (size < MIN_BYTES) continue;

  const pipeline = sharp(file)
    .rotate() // corrige a orientação de fotos de celular
    .resize(MAX_SIDE, MAX_SIDE, { fit: "inside", withoutEnlargement: true });

  const output =
    ext === ".png"
      ? await pipeline.png({ compressionLevel: 9, palette: true }).toBuffer()
      : ext === ".webp"
        ? await pipeline.webp({ quality: 80 }).toBuffer()
        : await pipeline.jpeg({ quality: 80, progressive: true, mozjpeg: true }).toBuffer();

  if (output.length < size) {
    await writeFile(file, output);
    saved += size - output.length;
    console.log(`[optimize-images] ${file}: ${Math.round(size / 1024)}K -> ${Math.round(output.length / 1024)}K`);
  }
}

console.log(`[optimize-images] economia total: ${(saved / 1024 / 1024).toFixed(1)} MB`);
