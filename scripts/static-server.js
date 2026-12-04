const { createServer } = require("node:http");
const { createReadStream, existsSync, statSync } = require("node:fs");
const { extname, join, normalize } = require("node:path");

const root = join(process.cwd(), "out");
const port = Number(process.env.PORT || 3000);

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".xml": "application/xml; charset=utf-8"
};

createServer((request, response) => {
  const url = new URL(request.url || "/", `http://${request.headers.host || "localhost"}`);
  const wantsMarkdown = /text\/markdown/i.test(request.headers.accept || "");
  const pathname = decodeURIComponent(url.pathname);
  // Agents that send Accept: text/markdown get the Markdown version of the home page.
  const filePath = wantsMarkdown && (pathname === "/" || pathname === "/index.html")
    ? resolveFile("/index.md")
    : resolveFile(pathname);

  if (!filePath) {
    response.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    response.end("<h1>404</h1>");
    return;
  }

  const ext = extname(filePath);
  const headers = {
    "Content-Type": contentTypes[ext] || "application/octet-stream",
    "Cache-Control": ext === ".html" || ext === ".md" || ext === ".txt" ? "no-cache" : "public, max-age=31536000, immutable"
  };
  if (ext === ".html" || ext === ".md") {
    headers.Vary = "Accept";
    headers.Link = '</llms.txt>; rel="describedby"; type="text/plain", </index.md>; rel="alternate"; type="text/markdown"';
  }
  response.writeHead(200, headers);
  createReadStream(filePath).pipe(response);
}).listen(port, () => {
  console.log(`Static Batum site running on port ${port}`);
});

function resolveFile(pathname) {
  if (!existsSync(root)) {
    return null;
  }

  const safePath = normalize(pathname).replace(/^(\.\.[/\\])+/, "");
  const candidates = [
    join(root, safePath),
    join(root, safePath, "index.html"),
    join(root, `${safePath}.html`),
    ...(extname(safePath) ? [] : [join(root, "index.html")])
  ];

  for (const candidate of candidates) {
    if (candidate.startsWith(root) && existsSync(candidate) && statSync(candidate).isFile()) {
      return candidate;
    }
  }

  return null;
}
