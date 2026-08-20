/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#0B0C0E',
          soft: '#0F1114',
          panel: '#14161A',
          panel2: '#181B21',
          line: '#23262D',
          line2: '#2C313A'
        },
        paper: {
          DEFAULT: '#F7F6F2',
          panel: '#FFFFFF',
          line: '#E7E4DB'
        },
        ink: {
          DEFAULT: '#ECEEF1',
          muted: '#A2A9B1',
          faint: '#6E7580'
        },
        carbon: {
          DEFAULT: '#15171A',
          muted: '#5C626B'
        },
        mint: {
          DEFAULT: '#2FE0B8',
          dim: '#12A98A',
          soft: 'rgba(47,224,184,0.10)'
        },
        violet: {
          DEFAULT: '#9CA6FF',
          dim: '#6D78E8',
          soft: 'rgba(156,166,255,0.10)'
        }
      },
      fontFamily: {
        display: ['Manrope', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      backgroundImage: {
        dots: 'radial-gradient(rgba(130,140,152,0.16) 1px, transparent 1px)',
        'dots-light': 'radial-gradient(rgba(40,45,52,0.12) 1px, transparent 1px)'
      },
      backgroundSize: {
        dots: '16px 16px'
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(47,224,184,0.28)',
        panel: '0 1px 2px rgba(16,18,22,0.04), 0 18px 44px -22px rgba(16,18,22,0.28)',
        lift: '0 10px 30px -12px rgba(16,18,22,0.25)'
      },
      animation: {
        blink: 'blink 1.1s steps(1) infinite',
        'ping-slow': 'ping 2.4s cubic-bezier(0,0,0.2,1) infinite',
        dash: 'dash 2.2s linear infinite',
        flow: 'flow 4.5s ease-in-out infinite'
      },
      keyframes: {
        blink: { '0%,49%': { opacity: 1 }, '50%,100%': { opacity: 0 } },
        dash: { to: { strokeDashoffset: -14 } },
        flow: {
          '0%': { top: '-2px', opacity: 0 },
          '15%': { opacity: 1 },
          '85%': { opacity: 1 },
          '100%': { top: 'calc(100% - 2px)', opacity: 0 }
        }
      }
    }
  },
  plugins: []
}
