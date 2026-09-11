import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { createRequire } from "node:module";
import MarkdownIt from "markdown-it";

const require = createRequire(import.meta.url);
const __dirname = dirname(fileURLToPath(import.meta.url));

export const repoRoot = join(__dirname, "..");
export const profileReadmePath = join(repoRoot, "profile", "README.md");

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
});

/**
 * Render the organization profile README into a self-contained HTML page
 * styled to closely match how GitHub displays it on the org profile page.
 */
export async function renderProfileHtml() {
  const source = await readFile(profileReadmePath, "utf8");
  const body = md.render(source);

  const cssPath = require.resolve("github-markdown-css/github-markdown.css");
  const githubMarkdownCss = await readFile(cssPath, "utf8");

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>10102-io · GitHub profile preview</title>
    <style>${githubMarkdownCss}</style>
    <style>
      body {
        margin: 0;
        background: #f6f8fa;
        color-scheme: light;
      }
      .page {
        max-width: 900px;
        margin: 0 auto;
        padding: 32px 16px 64px;
      }
      .preview-banner {
        font: 12px/1.4 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        color: #57606a;
        background: #ddf4ff;
        border: 1px solid #54aeff66;
        border-radius: 6px;
        padding: 8px 12px;
        margin-bottom: 24px;
      }
      .markdown-body {
        box-sizing: border-box;
        background: #ffffff;
        border: 1px solid #d0d7de;
        border-radius: 6px;
        padding: 32px 40px;
      }
    </style>
  </head>
  <body>
    <div class="page">
      <div class="preview-banner">
        Local preview of <code>profile/README.md</code> — rendered the way GitHub shows the 10102-io organization profile.
      </div>
      <article class="markdown-body">
${body}
      </article>
    </div>
  </body>
</html>
`;
}
