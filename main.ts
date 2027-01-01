// Aurora Curling entry point.
// The game is a single self-contained HTML file (index.html) with no
// external resources. This module serves it for local play:
//   deno run --allow-read --allow-net main.ts
// or open index.html directly in a desktop browser.
const html = await Deno.readTextFile(new URL("./index.html", import.meta.url));
Deno.serve({ port: 8000 }, () =>
  new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } })
);
