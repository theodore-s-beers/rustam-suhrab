import prettier from "eslint-config-prettier";
import js from "@eslint/js";
import { defineConfig, includeIgnoreFile } from "eslint/config";
import { loadConfig } from "@sveltejs/load-config";
import svelte from "eslint-plugin-svelte";
import globals from "globals";
import { fileURLToPath } from "node:url";
import ts from "typescript-eslint";

const gitignorePath = fileURLToPath(new URL("./.gitignore", import.meta.url));
const loaded = await loadConfig("./", { traverse: false });
if (loaded && "error" in loaded) throw loaded.error;

export default defineConfig(
	includeIgnoreFile(gitignorePath),
	js.configs.recommended,
	...ts.configs.recommended,
	...svelte.configs.recommended,
	prettier,
	...svelte.configs.prettier,
	{
		languageOptions: {
			globals: { ...globals.browser, ...globals.node },
		},
		rules: { "no-undef": "off" },
	},
	{
		files: ["**/*.svelte", "**/*.svelte.ts", "**/*.svelte.js"],
		languageOptions: {
			parserOptions: {
				projectService: true,
				extraFileExtensions: [".svelte"],
				parser: ts.parser,
				svelteConfig: loaded?.config,
			},
		},
	},
);
