import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  trailingSlash: "never",
  server: { host: true, port: Number(process.env.PORT ?? 4321) },
});
