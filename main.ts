import * as fs from "node:fs";
import * as path from "node:path";

// Output limits and location (per the bounty spec).
const MAX_CHARS = 280; // includes the single trailing newline
const DEFAULT_OUTPUT_DIR = "/output";
const OUTPUT_FILENAME = "entry.txt";

// The forecast, held as two parts: the call (what happens) and the reason (why).
const CALL =
  "BTC/USD closes at $44,200 at the Binance daily close, 00:00 UTC on 7 December 2026";
const REASON =
  "the $41,034 capitulation low held on $114B of panic volume, and short covering into a thin weekend book reclaims the breakdown shelf.";

// Join the parts into one line, then add exactly one trailing newline.
const forecastText = `${CALL}: ${REASON}`;
const fileContents = `${forecastText}\n`;

// Guards: non-empty, single line (so the file ends in exactly one newline),
// and at most MAX_CHARS characters counted as Unicode code points.
if (forecastText.trim().length === 0) {
  throw new Error("Forecast text is empty.");
}
if (/[\r\n]/.test(forecastText)) {
  throw new Error("Forecast text must be a single line with no line breaks.");
}
const charCount = [...fileContents].length;
if (charCount > MAX_CHARS) {
  throw new Error(
    `Forecast is ${charCount} characters including the trailing newline; the limit is ${MAX_CHARS}.`,
  );
}

// Write to $MAKEFUN_OUTPUT_DIR (or the default), creating the directory if needed.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || DEFAULT_OUTPUT_DIR;
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, OUTPUT_FILENAME), fileContents, "utf8");
