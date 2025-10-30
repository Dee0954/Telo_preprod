/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
    extend: {
      colors: {
        telomere: {
          50: "var(--color-telomere-50)",
          100: "var(--color-telomere-100)",
          200: "var(--color-telomere-200)",
          300: "var(--color-telomere-300)",
          400: "var(--color-telomere-400)",
          500: "var(--color-telomere-500)",
          600: "var(--color-telomere-600)",
          700: "var(--color-telomere-700)",
          800: "var(--color-telomere-800)",
          900: "var(--color-telomere-900)",
        }
      }
    }
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
    require("tailwindcss-animate"),
  ],
}