import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "hey, it's your mug. empty since 11, holding one ring stain and no dignity. it's 3pm — refill me before I text the kettle. please. I'm begging with a handle.";

// Gate: entry.txt must be 1–160 UTF-8 characters, not only whitespace, single line.
if (
  [...entry].length < 1 ||
  [...entry].length > 160 ||
  entry.trim().length === 0 ||
  entry.includes("\n") ||
  entry.includes("\r")
) {
  throw new Error(
    `entry must be 1-160 chars, single line, got ${[...entry].length} chars`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
