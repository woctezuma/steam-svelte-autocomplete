import js from "@eslint/js";
import svelte from "eslint-plugin-svelte";
import globals from "globals";

export default [
	{
		ignores: [
			"dist/",
			"node_modules/",
			"public/game-list.json",
			// Vendored third-party component (simple-svelte-autocomplete).
			"src/SimpleAutocomplete.svelte",
		],
	},
	js.configs.recommended,
	...svelte.configs["flat/recommended"],
	{
		languageOptions: {
			globals: {
				...globals.browser,
				...globals.node,
			},
		},
	},
];
