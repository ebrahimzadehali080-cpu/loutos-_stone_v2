/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-vazir)', 'sans-serif'],
      },
      colors: {
        charcoal: '#111214',
        gold: '#C9A227',
        silver: '#F1F5F9', // رنگ نقره‌ای جدید
        silverDark: '#E2E8F0',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
