import { fileURLToPath, URL } from "node:url";
import Vue from "@vitejs/plugin-vue";
import namedPort from "named-port";
import { defineConfig } from "vite";
import VueRouter from "vue-router/vite";
import type { TreeNode } from "vue-router/unplugin";
import pkg from "./package.json" with { type: "json" };

function getRouteName(node: TreeNode): string {
  if (!node.parent) return "";
  const parentName = getRouteName(node.parent);
  let name = node.value.rawSegment;
  name = name[0].toUpperCase() + name.slice(1);
  if (!parentName) return name;
  return parentName;
}

// https://vitejs.dev/config
export default defineConfig({
  plugins: [
    VueRouter({
      dts: "./src/types/lib/typed-router.ts",
      caseSensitive: true, // remove in vue-router@6,
      getRouteName
    }),
    Vue()
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url))
    }
  },
  server: {
    port: namedPort(pkg.name, { min: 7000, max: 10000 })
  }
});
