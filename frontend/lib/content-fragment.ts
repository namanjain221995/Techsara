import { readFileSync } from "fs";
import { join } from "path";

/**
 * Reads an HTML fragment from /content at build or request time on the server.
 *
 * Two kinds of content live there as HTML: the legal documents, whose wording must
 * not drift, and the booking widget, whose element ids are a contract with
 * /public/legacy/book.js. Everything else on the site is React.
 */
export function readContentFragment(relativePath: string): string {
  return readFileSync(join(process.cwd(), "content", relativePath), "utf8");
}
