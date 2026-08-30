/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#080808",
        surface: "#101010",
        elevated: "#161616",
        offwhite: {
          DEFAULT: "#F1EEE7",
          darker: "#E5E0D5",
          muted: "#B5B1A8",
        },
        red: {
          deep: "#A51D1D",
          accent: "#C52B2B",
          glow: "rgba(165, 29, 29, 0.4)",
        },
        gray: {
          dark: "#222222",
          border: "rgba(241, 238, 231, 0.12)",
          "border-light": "rgba(8, 8, 8, 0.15)",
        }
      },
      fontFamily: {
        display: ['"Anton"', 'sans-serif'],
        serif: ['"Cinzel"', 'serif'],
        sans: ['"Space Grotesk"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      animation: {
        'pulse-bar': 'pulseBar 0.8s infinite alternate ease-in-out',
        'scroll-thumb': 'scrollThumbMove 2s infinite ease-in-out',
      },
      keyframes: {
        pulseBar: {
          '0%': { height: '3px' },
          '100%': { height: '14px' }
        },
        scrollThumbMove: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(300%)' }
        }
      }
    },
  },
  plugins: [],
}
