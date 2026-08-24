/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#070a13',
        panel: 'rgba(255,255,255,0.045)',
        'panel-border': 'rgba(255,255,255,0.09)',
        ink: '#eef1f7',
        muted: '#8b93a7',
        violet: {
          DEFAULT: '#8b7bff',
          soft: '#a89bff',
          dim: '#4a3f99'
        },
        teal: {
          DEFAULT: '#49d9c8',
          soft: '#8ff0e3'
        },
        amber: '#ffc971',
        coral: '#ff7a7a'
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(139, 123, 255, 0.45)',
        'glow-teal': '0 0 40px -10px rgba(73, 217, 200, 0.45)'
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(14px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' }
        },
        dash: {
          '0%': { strokeDashoffset: 'var(--dash-start)' },
          '100%': { strokeDashoffset: 'var(--dash-end)' }
        },
        pulseSoft: {
          '0%, 100%': { opacity: 0.6 },
          '50%': { opacity: 1 }
        }
      },
      animation: {
        fadeUp: 'fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
        dash: 'dash 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        pulseSoft: 'pulseSoft 2s ease-in-out infinite'
      }
    }
  },
  plugins: []
};
