import "dotenv/config";
import express from "express";
import { createServer } from "http";
import { Readable } from "node:stream";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { publicPlatformScript } from "./publicConfig";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";

async function startServer() {
  const app = express();
  const server = createServer(app);
  // Configure body parser with larger size limit for file uploads
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));
  app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
  app.get("/api/platform/config.js", (_req, res) => {
    res.set("Cache-Control", "no-store").type("application/javascript").send(publicPlatformScript());
  });
  // Keep the browser same-origin while reusing the reference site's public media APIs.
  // The allowlist prevents this convenience proxy from becoming an open proxy.
  app.use("/api/talkless", async (req, res, next) => {
    const relative = req.originalUrl.replace(/^\/api\/talkless/, "/api");
    const pathname = relative.split("?", 1)[0];
    const allowed = ["/api/music/", "/api/videos/", "/api/radio/", "/api/lyrics", "/api/feed", "/api/scores", "/api/app-version"];
    if (!allowed.some(prefix => pathname === prefix || pathname.startsWith(prefix))) return next();
    try {
      const upstream = await fetch(`https://music.talkless.co.ke${relative}`, { redirect: "follow" });
      res.status(upstream.status);
      const contentType = upstream.headers.get("content-type");
      const contentLength = upstream.headers.get("content-length");
      if (contentType) res.setHeader("content-type", contentType);
      if (contentLength) res.setHeader("content-length", contentLength);
      const disposition = upstream.headers.get("content-disposition");
      if (disposition) res.setHeader("content-disposition", disposition);
      if (!upstream.body) return res.end();
      Readable.fromWeb(upstream.body as any).pipe(res);
    } catch (error) {
      console.error("[Talkless proxy]", error);
      res.status(502).json({ ok: false, error: "Reference media API unavailable" });
    }
  });
  registerOAuthRoutes(app);
  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );
  // development mode uses Vite, production mode uses static files
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const port = Number(process.env.PORT || "3000");
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Invalid PORT");
  server.on("error", error => { console.error("Server failed:", error.message); process.exit(1); });
  server.listen(port, "0.0.0.0", () => console.log(`Server listening on port ${port}`));
}

startServer().catch(error => { console.error(error); process.exit(1); });
