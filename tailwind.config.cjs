/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			fontFamily: {
				sans: ['"Source Sans 3 Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
			},
		},
	},
	plugins: [require("@tailwindcss/typography"),require("daisyui")],
	daisyui: {
		themes: [
			{
				"nora-light": {
					"color-scheme": "light",
					"primary": "#6D28D9",
					"primary-content": "#FFFFFF",
					"secondary": "#374151",
					"secondary-content": "#FFFFFF",
					"accent": "#06B6D4",
					"accent-content": "#082F3A",
					"neutral": "#374151",
					"neutral-content": "#F9FAFB",
					"base-100": "#FAFAFA",
					"base-200": "#F0F0F3",
					"base-300": "#E1E3E8",
					"base-content": "#111827",
				},
				"nora-dark": {
					"color-scheme": "dark",
					"primary": "#38BDF8",
					"primary-content": "#0B1120",
					"secondary": "#A78BFA",
					"secondary-content": "#0B1120",
					"accent": "#FB7185",
					"accent-content": "#0B1120",
					"neutral": "#1E293B",
					"neutral-content": "#E2E8F0",
					"base-100": "#0B1120",
					"base-200": "#0F172A",
					"base-300": "#1E293B",
					"base-content": "#E2E8F0",
				},
			},
		],
		darkTheme: "nora-dark",
		logs: false, // Shows info about daisyUI version and used config in the console when building your CSS
	  }
}
