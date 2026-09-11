import { createServer } from "node:http";
import { renderProfileHtml } from "./render.mjs";

const host = process.env.HOST ?? "0.0.0.0";
const port = Number(process.env.PORT ?? 4173);

const server = createServer(async (req, res) => {
  try {
    if (req.url === "/healthz") {
      res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
      res.end("ok");
      return;
    }

    // Re-render on every request so edits to the README show up on refresh.
    const html = await renderProfileHtml();
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(html);
  } catch (err) {
    res.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
    res.end(`Failed to render profile README:\n${err?.stack ?? err}`);
  }
});

server.listen(port, host, () => {
  console.log(`Profile preview server running at http://${host}:${port}`);
  console.log("Live-rerenders profile/README.md on each request. Ctrl+C to stop.");
});
