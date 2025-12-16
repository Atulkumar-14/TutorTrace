/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef8ff',
          100: '#d9f0ff',
          200: '#aee0ff',
          300: '#7ccaff',
          400: '#4db0ff',
          500: '#1f97ff',
          600: '#0b76e6',
          700: '#075bb4',
          800: '#064488',
          900: '#052f60',
        },
      },
      boxShadow: {
        glow: '0 0 20px rgba(31,151,255,0.35), 0 0 60px rgba(31,151,255,0.25)',
      },
      backgroundImage: {
        mesh: 'radial-gradient(80% 80% at 10% 10%, rgba(31,151,255,0.15) 0%, transparent 60%), radial-gradient(70% 70% at 90% 10%, rgba(255,149,0,0.12) 0%, transparent 60%), radial-gradient(60% 60% at 50% 90%, rgba(147,51,234,0.10) 0%, transparent 60%)',
      },
    },
  },
  plugins: [],
}

