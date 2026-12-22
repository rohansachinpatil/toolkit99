import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import worker from "./worker.js";
const data = new Map();
const BUCKET = {
  async put(key, bytes, opts) {
    if (data.has(key)) return null;
    data.set(key, {
      key,
      uploaded: new Date(),
      customMetadata: opts.customMetadata,
      arrayBuffer: async () => bytes,
    });
    return true;
  },
  async get(key) {
    return data.get(key);
  },
  async list() {
    return { objects: [...data.values()] };
  },
  async delete(key) {
    [key].flat().forEach((k) => data.delete(k));
  },
};
function setup(server) {
  server.middlewares.use(async (req, res, next) => {
    if (!req.url.startsWith("/api/")) return next();
    const response = await worker.fetch(
      new Request("http://localhost" + req.url, {
        method: req.method,
        headers: req.headers,
        body: req.method === "POST" ? req : undefined,
        duplex: "half",
      }),
      { BUCKET },
    );
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  });
}
export default {
  define: { "import.meta.env.VERCEL_TRANSFER": JSON.stringify(process.env.VERCEL === "1") },
  esbuild: { jsx: "automatic" },
  build: { outDir: "dist/client" },
  resolve: { alias: { "@": fileURLToPath(new URL(".", import.meta.url)) } },
  plugins: [
    tailwindcss(),
    { name: "transfer", configureServer: setup, configurePreviewServer: setup },
  ],
};
