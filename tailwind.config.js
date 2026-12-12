/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        startech: {
          navy: '#081621',
          navyLight: '#0F2438',
          orange: '#EF4A23',
          orangeHover: '#D53E1B',
          blue: '#3749BB',
          purple: '#6E2594',
          bg: '#F2F4F8',
          border: '#E5E7EB',
          text: '#111111',
          muted: '#666666',
        },
        // Keep choco aliases mapped cleanly for any secondary pages
        choco: {
          primary: '#081621',
          deep: '#081621',
          secondary: '#3749BB',
          medium: '#4B5563',
          caramel: '#EF4A23',
          cream: '#F2F4F8',
          border: '#E5E7EB',
          text: '#111111',
          muted: '#666666',
          success: '#16A34A',
          star: '#F59E0B',
        },
      },
      fontFamily: {
        sans: ['Hind Siliguri', 'Trebuchet MS', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Hind Siliguri', 'Trebuchet MS', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 4px rgba(0,0,0,0.06)',
        'card-hover': '0 6px 20px rgba(8,22,33,0.12)',
      },
    },
  },
  plugins: [],
};
