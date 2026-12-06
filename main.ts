import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const takeLine =
  "Agents are ten times faster at typing code and exactly as fast at deciding what code to write, which was always the hard part.";

function resolveTarget(): { folder: string; file: string } {
  const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return { folder, file: join(folder, "entry.txt") };
}

function checkRoundTrip(file: string): void {
  const back = readFileSync(file, "utf8");
  if (back !== takeLine) {
    throw new Error("the take did not survive the round trip");
  }
}

function emitTake(): void {
  const { folder, file } = resolveTarget();
  mkdirSync(folder, { recursive: true });
  writeFileSync(file, takeLine, "utf8");
  checkRoundTrip(file);
  console.log(takeLine);
}

emitTake();
