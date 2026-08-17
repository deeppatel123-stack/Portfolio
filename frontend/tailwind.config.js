/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: '#0B0D10',
          soft: '#0F1216',
          panel: '#12151A',
          panel2: '#161A21',
          line: '#23272E',
          line2: '#2C313A'
        },
        paper: {
          DEFAULT: '#F6F5F1',
          panel: '#FFFFFF',
          line: '#E4E2DA'
        },
        ink: {
          DEFAULT: '#E8EAED',
          muted: '#8B92A0',
          faint: '#5B6270'
        },
        carbon: {
          DEFAULT: '#12151A',
          muted: '#565C66'
        },
        signal: {
          DEFAULT: '#4FF0C7',
          dim: '#2E9C82',
          soft: 'rgba(79,240,199,0.12)'
        },
        amber: {
          DEFAULT: '#FFB454',
          dim: '#B87F2F',
          soft: 'rgba(255,180,84,0.12)'
        },
        electric: {
          DEFAULT: '#7C9CFF',
          soft: 'rgba(124,156,255,0.12)'
        }
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      backgroundImage: {
        grid: 'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
        'grid-light': 'linear-gradient(to right, rgba(18,21,26,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(18,21,26,0.05) 1px, transparent 1px)'
      },
      backgroundSize: {
        grid: '44px 44px'
      },
      boxShadow: {
        glow: '0 0 40px -6px rgba(79,240,199,0.35)',
        'glow-amber': '0 0 40px -6px rgba(255,180,84,0.35)',
        panel: '0 1px 0 0 rgba(255,255,255,0.04) inset, 0 20px 50px -20px rgba(0,0,0,0.6)'
      },
      animation: {
        blink: 'blink 1.1s steps(1) infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        marquee: 'marquee 28s linear infinite'
      },
      keyframes: {
        blink: { '0%,49%': { opacity: 1 }, '50%,100%': { opacity: 0 } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } }
      }
    }
  },
  plugins: []
}
