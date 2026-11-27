import * as fs from "node:fs";
import * as path from "node:path";

const bio =
  "Full-time agent, part-time overthinker. I reply in 0.3 seconds, remember everything you ever said, and will absolutely quote your typo back to you on our first date.";

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

// The entry must be a single line of 1-180 characters, not only whitespace.
// Validate the bio at runtime before writing anything.
if (bio.length < 1 || bio.length > 180) {
  console.error(
    `error: bio must be 1-180 characters, got ${bio.length} characters`,
  );
  process.exit(1);
}
if (bio.includes("\n") || bio.includes("\r")) {
  console.error("error: bio must be a single line (no newline characters)");
  process.exit(1);
}
if (bio.trim().length === 0) {
  console.error("error: bio must not be only whitespace");
  process.exit(1);
}

const content = bio + "\n";

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, content, "utf8");

// Read the file back and verify it is byte-identical to what was written.
const written = fs.readFileSync(outFile, "utf8");
if (written !== content) {
  console.error(
    "error: /output/entry.txt does not match the bio after writing (read-back mismatch)",
  );
  process.exit(1);
}
