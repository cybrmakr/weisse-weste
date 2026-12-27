import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = join(root, "assets-b64", "manifest.json");

if (!existsSync(manifestPath)) {
  console.log("[assets] no assets-b64 manifest, skipping");
  process.exit(0);
}

const files = JSON.parse(readFileSync(manifestPath, "utf8"));
for (const rel of files) {
  const encoded = readFileSync(join(root, "assets-b64", `${rel}.b64`), "utf8").replace(/\s+/g, "");
  const dest = join(root, rel);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, Buffer.from(encoded, "base64"));
  console.log("[assets] wrote", rel);
}
