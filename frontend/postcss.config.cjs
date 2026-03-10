/**
 * PostCSS configuration is required by Tailwind to transform utility classes.
 * The order matters: Tailwind needs to run before autoprefixer.
 */
module.exports = {
	plugins: {
		tailwindcss: {},
		autoprefixer: {}
	}
};


