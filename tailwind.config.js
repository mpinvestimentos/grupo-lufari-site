/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // =============================================
      // IDENTIDADE VISUAL — GRUPO LUFARI
      // Para alterar as cores, edite aqui
      // =============================================
      colors: {
        petroleum: {
          50:  '#e6f2f4',
          100: '#b3d8df',
          200: '#80becb',
          300: '#4da3b6',
          400: '#2690a6',
          500: '#1a7a8f',   // Azul petróleo principal
          600: '#156578',
          700: '#0f4f5e',
          800: '#0a3a45',
          900: '#052630',
        },
        lufari: {
          orange: '#E07B2A',  // Laranja premium
          'orange-light': '#f09248',
          'orange-dark': '#c4641a',
        },
        dark: {
          900: '#0d0d0d',
          800: '#141414',
          700: '#1c1c1c',
          600: '#242424',
          500: '#2e2e2e',
        },
      },
      fontFamily: {
        // Fonte display — headlines e títulos
        display: ['var(--font-display)', 'serif'],
        // Fonte corpo — textos e descrições
        body: ['var(--font-body)', 'sans-serif'],
        // Fonte mono — dados e números
        mono: ['var(--font-mono)', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-mesh': 'linear-gradient(135deg, var(--tw-gradient-stops))',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-right': 'slideRight 0.6s ease-out forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
};
