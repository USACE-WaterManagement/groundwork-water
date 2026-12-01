import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/postcss";
import pkg from "./package.json";
import fs from "node:fs";
import path from "node:path";

const externalPackages = [
  ...Object.keys(pkg.dependencies ?? {}),
  ...Object.keys(pkg.peerDependencies ?? {}),
];
const isExternalPackage = (id: string) =>
  externalPackages.some((name) => id === name || id.startsWith(`${name}/`));
const libraryAssetFileNames = (assetInfo: { name?: string }) => {
  if (assetInfo.name?.endsWith(".css")) {
    return "style.css";
  }
  return "assets/[name][extname]";
};
const removeCssEntrypointPlugin = (fileName: string) => ({
  name: "remove-css-entrypoint",
  closeBundle() {
    const filePath = path.resolve("dist", fileName);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  },
});

// Based off of Groundwork proper's lib vs doc config
export default defineConfig(({ mode }) => {
  if (mode === "lib") {
    console.log("Building library");
    return {
      plugins: [react(), tailwindcss()],
      test: {
        environment: "jsdom",
        globals: true,
      },
      publicDir: false,
      build: {
        minify: false,
        lib: {
          name: "GroundworkWater",
          fileName: (format) =>
            format === "umd" ? "groundwork-water.umd.cjs" : "index.js",
          entry: "lib/index.jsx",
          formats: ["es", "umd"],
          cssFileName: "style",
        },
        rollupOptions: {
          external: isExternalPackage,
          output: [
            {
              format: "es",
              dir: "dist",
              preserveModules: true,
              preserveModulesRoot: "lib",
              entryFileNames: "es/[name].js",
              chunkFileNames: "es/chunks/[name]-[hash].js",
              assetFileNames: libraryAssetFileNames,
            },
            {
              format: "umd",
              name: "GroundworkWater",
              entryFileNames: "groundwork-water.umd.cjs",
              assetFileNames: libraryAssetFileNames,
              globals: {
                react: "React",
                "react-dom": "ReactDOM",
                "@tanstack/react-virtual": "ReactVirtual",
                "@tanstack/react-query": "ReactQuery",
                ol: "ol",
                "plotly.js-basic-dist": "Plotly",
                cwmsjs: "cwmsjs",
                "@usace/groundwork": "Groundwork",
              },
            },
          ],
        },
      },
    };
  } else if (mode === "css") {
    console.log("Building library CSS");
    return {
      plugins: [
        react(),
        tailwindcss(),
        removeCssEntrypointPlugin("style-entry.js"),
        {
          name: "consumer-stylesheet-entry",
          generateBundle() {
            // Resolve the peer's CSS in the consuming app, not at library build time.
            this.emitFile({
              type: "asset",
              fileName: "style.css",
              source:
                '@import "@usace/groundwork/dist/style.css";\n' +
                '@import "./groundwork-water.css";\n',
            });
          },
        },
      ],
      publicDir: false,
      build: {
        emptyOutDir: false,
        lib: {
          entry: "lib/style-entry.js",
          name: "GroundworkWaterStyles",
          fileName: () => "style-entry.js",
          formats: ["es"],
        },
        rollupOptions: {
          output: {
            assetFileNames: (assetInfo) => {
              if (assetInfo.name?.endsWith(".css")) {
                return "groundwork-water.css";
              }
              return "assets/[name][extname]";
            },
          },
        },
      },
    };
  } else {
    console.log("Building Docs App: ", mode);
    const base = mode === "production" ? "/groundwork-water/" : "/";
    return {
      plugins: [react(), tailwindcss()],
      test: {
        environment: "jsdom",
        globals: true,
      },
      base: base,
      build: {
        outDir: "docs",
      },
      define: {
        "import.meta.env.PKG_VERSION": JSON.stringify(pkg.version),
      },
    };
  }
});
