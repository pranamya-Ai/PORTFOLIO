import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * Ensures the production dist/index.html works both over HTTP and when
 * double-clicked directly via file:// by using a classic deferred IIFE bundle.
 */
function fileProtocolCompatibleHtml() {
  return {
    name: "file-protocol-compatible-html",
    apply: "build",
    enforce: "post",
    transformIndexHtml(html) {
      let updated = html
        .replace(/\s+crossorigin/g, "")
        .replace(/<script\s+type="module"\s+src="([^"]+)"><\/script>/g, "")
        .replace(
          /<\/body>/,
          () => {
            const match = html.match(
              /<script\s+type="module"(?:\s+crossorigin)?\s+src="([^"]+)"><\/script>/
            );
            if (!match) return "</body>";
            return `  <script defer src="${match[1]}"></script>\n  </body>`;
          }
        );
      return updated;
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), fileProtocolCompatibleHtml()],
  build: {
    rollupOptions: {
      output: {
        format: "iife",
        inlineDynamicImports: true,
      },
    },
  },
});
