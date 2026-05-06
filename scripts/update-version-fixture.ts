// Run once to update fixtures/large-100kb.txt in place:
//   node --experimental-strip-types scripts/update-version-fixture.ts
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, dirname } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const fixturePath = join(__dirname, "..", "fixtures", "large-100kb.txt");

const original = readFileSync(fixturePath, "utf8");
const lines = original.split("\n");

let replaced = false;
const updated = lines.map((line) => {
  if (!replaced && line.includes("VERSION=1.0.0")) {
    replaced = true;
    return line.replace("VERSION=1.0.0", "VERSION=2.0.0");
  }
  return line;
});

const result = replaced ? updated.join("\n") : ["VERSION=2.0.0", ...lines].join("\n");

writeFileSync(fixturePath, result, "utf8");
process.stdout.write(replaced ? "Replaced existing VERSION=1.0.0\n" : "Prepended VERSION=2.0.0\n");