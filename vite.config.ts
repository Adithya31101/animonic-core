import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
	build: {
		lib: {
			entry: resolve(__dirname, "src/main.ts"),
			name: "AnimonicCore",
			fileName: (format) => {
				if (format === "es") return "animonic-core.es.js";
				if (format === "cjs") return "animonic-core.cjs.js";
				return "animonic-core.umd.js";
			},
			formats: ["es", "cjs", "umd"],
		},
		rollupOptions: {
			external: ["gsap", "zod", "chevrotain"],
			output: {
				globals: {
					gsap: "gsap",
					zod: "z",
					chevrotain: "chevrotain",
				},
			},
		},
		sourcemap: true,
		minify: "esbuild",
	},
});
