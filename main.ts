// Rain Boot Hideaway — entry program for the make.fun
// "Cutest Kitten Picture Showdown" bounty.
// The picture itself is committed in this repo as kitten.png.
// This program does one deterministic thing: copy that committed
// picture to /output/entry.png so the grader can judge it.
// No network, no dependencies, no randomness, no generation at grade time.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this file, so the program works from any
// working directory the grader chooses to run it in.
const here = dirname(fileURLToPath(import.meta.url));
const sourceImage = join(here, "kitten.png");
const outputDir = "/output";
const outputImage = join(outputDir, "entry.png");

function main() {
  // Make sure /output exists before we write into it.
  mkdirSync(outputDir, { recursive: true });

  // Copy the committed picture byte-for-byte to the graded location.
  copyFileSync(sourceImage, outputImage);

  // Verify the copy landed whole and inside the bounty gate
  // (a complete PNG, at most 1,048,576 bytes) before reporting success.
  const copied = statSync(outputImage);
  const gateBytes = 1048576;
  if (copied.size === 0 || copied.size > gateBytes) {
    throw new Error(
      `entry.png is ${copied.size} bytes, outside the 1..${gateBytes} byte gate`,
    );
  }
  console.log(`wrote ${outputImage} (${copied.size} bytes)`);
}

main();
