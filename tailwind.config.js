/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'field-green': '#4ade80',
        'field-dark': '#16a34a',
        'team-a': '#3b82f6',
        'team-b': '#ef4444',
      },
    },
  },
  plugins: [],
}