const fs = require("node:fs");
const path = require("node:path");

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

fs.mkdirSync(outputDir, { recursive: true });

const names = fs
  .readdirSync(inputDir)
  .filter((n) => fs.statSync(path.join(inputDir, n)).isFile())
  .sort();

for (const name of names) {
  const buf = fs.readFileSync(path.join(inputDir, name));
  const id = name.endsWith(".in") ? name.slice(0, -3) : name;
  const counts = [];
  let fields = 1;
  let inQuote = false;
  const n = buf.length;
  for (let i = 0; i < n; i++) {
    const b = buf[i];
    if (b === 0x22) {
      // double-quote
      if (inQuote && i + 1 < n && buf[i + 1] === 0x22) {
        i++; // doubled quote: consume both, stay inside quotes
        continue;
      }
      inQuote = !inQuote;
    } else if (b === 0x2c && !inQuote) {
      // comma outside quotes ends a field
      fields++;
    } else if (b === 0x0a) {
      // LF ends a line
      counts.push(fields);
      fields = 1;
      inQuote = false;
    }
  }
  // a final line not ended by LF (the brief always ends each line with LF,
  // but be safe)
  if (n > 0 && buf[n - 1] !== 0x0a) {
    counts.push(fields);
  }
  let out = "";
  if (counts.length > 0) {
    out = counts.join("\n") + "\n";
  }
  fs.writeFileSync(path.join(outputDir, id + ".out"), out);
}
