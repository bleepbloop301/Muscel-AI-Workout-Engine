import fs from "node:fs";
import path from "node:path";

const banned = [
  /SUPABASE_SERVICE_ROLE/i,
  /OPENAI_API_KEY/i,
  /eyJhbGci[A-Za-z0-9._-]+/,
  /sk-[A-Za-z0-9_-]{20,}/
];

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if ([".git", "node_modules"].includes(entry.name)) return [];
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

const hits = walk(process.cwd()).filter((file) => {
  if (file.endsWith(path.join("scripts", "check-secrets.js"))) return false;
  const text = fs.readFileSync(file, "utf8");
  return banned.some((pattern) => pattern.test(text));
});

if (hits.length) {
  console.error("Potential secret-like strings:", hits);
  process.exit(1);
}
console.log("No obvious secrets found.");
