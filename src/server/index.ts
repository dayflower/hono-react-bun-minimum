import { Hono } from "hono";
import { serveStatic } from "hono/bun";
import homepage from "../../index.html";

const app = new Hono();
const isDev = process.env.NODE_ENV !== "production";

app.get("/api/clock", (c) => {
  return c.json({ time: new Date().toLocaleString() });
});

app.use("/static/*", serveStatic({ root: "./" }));

if (!isDev) {
  const template = await Bun.file(
    new URL("../../index.html", import.meta.url),
  ).text();
  const prodHTML = template.replace(
    '<script type="module" src="./src/client/index.tsx"></script>',
    '<script type="module" src="/static/dist/client.js"></script>',
  );
  app.get("*", (c) => c.html(prodHTML));
}

const server = isDev
  ? Bun.serve({
      port: 3000,
      routes: { "/": homepage },
      fetch: app.fetch,
      development: true,
    })
  : Bun.serve({
      port: 3000,
      fetch: app.fetch,
      development: false,
    });

console.log(`Server running on ${server.url}`);
