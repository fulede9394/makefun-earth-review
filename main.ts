// One-Star Reviews of Planet Earth — entry writer.
// Writes the one-line review to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const reviewConfig = {
  destinationDir: process.env.OUTPUT_DIR ?? "/output",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 159,
};

// The review itself: a landlord-complaint framing of the planet,
// naming two concrete, recognisable flaws (oil drilling, runaway heating).
const earthReviewText =
  "One star. Lovely views, but the landlord drilled the basement for oil, set the thermostat to 'boil,' and never answers maintenance calls.";

function validate(review: string): void {
  const trimmed = review.trim();
  if (trimmed.length < reviewConfig.minChars) {
    throw new Error("review is empty");
  }
  if (review.length > reviewConfig.maxChars) {
    throw new Error(
      `review is ${review.length} chars, over the ${reviewConfig.maxChars} cap`,
    );
  }
  if (review.includes("\n")) {
    throw new Error("review must be a single line");
  }
  // Guard: a trailing space would silently pad the entry's byte size.
  if (review !== trimmed) {
    throw new Error("review must not have leading or trailing whitespace");
  }
}

function emitReview(): void {
  validate(earthReviewText);
  mkdirSync(reviewConfig.destinationDir, { recursive: true });
  const target = join(reviewConfig.destinationDir, reviewConfig.fileName);
  writeFileSync(target, earthReviewText, "utf8");
  console.log(`wrote ${earthReviewText.length} chars to ${target}`);
}

emitReview();
