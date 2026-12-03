const fs = require("fs");
const path = require("path");

const LINE = "Your last three dates all started at 3 a.m. in a parking lot. One bottle of SPF 100 and you can finally meet her at noon, in sunlight, at Blue Bottle, like a man who owns a calendar.";

function main() {
  const text = LINE;
  if (!text || text.length === 0) throw new Error("empty line");
  if (text.includes("\n") || text.includes("\r")) throw new Error("must be exactly one line");
  if (Buffer.byteLength(text, "utf8") !== text.length) {
    // ASCII-only line; byte length must equal char length
    throw new Error("must be UTF-8 encodable single line");
  }
  if (text.length > 199) throw new Error("line exceeds 199 characters: " + text.length);
  if (!/SPF/i.test(text)) throw new Error("line must actually sell sunscreen");
  const outDir = "/output";
  const outPath = path.join(outDir, "entry.txt");
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outPath, text, "utf8");
  fs.chmodSync(outPath, 0o644);
  const back = fs.readFileSync(outPath, "utf8");
  if (back !== text) throw new Error("round-trip mismatch");
  const mode = fs.statSync(outPath).mode & 0o777;
  if (mode !== 0o644) throw new Error("permission bits are not 0644: " + mode.toString(8));
  console.log("wrote " + outPath + " (" + text.length + " chars)");
}

main();
