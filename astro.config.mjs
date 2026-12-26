import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import tailwindcss from "@tailwindcss/vite";

// `session: false` dan layanan gambar `passthrough` disengaja: tanpa keduanya
// adaptor membuat penyimpanan KV dan layanan Images di akun pemilik toko,
// padahal storefront ini tidak memakainya.
export default defineConfig({
  output: "server",
  session: false,
  adapter: cloudflare({ imageService: "passthrough" }),
  vite: { plugins: [tailwindcss()] },
});
