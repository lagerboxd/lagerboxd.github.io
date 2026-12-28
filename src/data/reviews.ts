import type { Quote } from "../types";

/* Reviews shown to every visitor.
 *
 * To add a comment, paste it here exactly as written. The app never edits the text.
 *
 *   {
 *     bar: "cantab",                      // id from src/data/bars.ts
 *     author: "their username",
 *     source: "Reddit",
 *     url: "https://www.reddit.com/...",  // link to the original comment
 *     text: "the comment, word for word",
 *     rating: 4.5,                        // 0.5 to 5
 *     estimated: true                     // true when you inferred the rating from the comment
 *   }
 *
 * Entries with sample: true are labeled as samples and don't count toward a bar's average.
 */
export const REVIEWS: Quote[] = [
  {
    bar: "cantab",
    author: "Sample reviewer",
    text: "This is a template review. It's here to show how a review looks on the page. Delete it from src/data/reviews.ts whenever you like.",
    rating: 3.5,
    sample: true
  }
];
