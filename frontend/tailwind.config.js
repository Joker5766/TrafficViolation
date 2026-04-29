/** @type {import('tailwindcss').Config} */
import orbitron from '@fontsource/orbitron/latin';
import rajdhani from '@fontsource/rajdhani/latin';

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        'cyber': ['Orbitron', 'monospace'],
        'hud': ['Rajdhani', 'monospace'],
      },
      colors: {
        // Cyberpunk palette
        'matrix': '#0d1117',
        'cyber-black': '#0a0e17',
        'chrome': '#1a1b26',
        'neon-cyan': '#00d4ff',
        'neon-magenta': '#ff00ff',
        'neon-lime': '#00ff88',
        'neon-pink': '#ff0080',
        'grid-green': '#39ff14',
        'holo-blue': '#7dd3ff',
        'scanline': 'rgba(0,255,136,0.1)',
        'glow': 'rgba(0,212,255,0.6)',
      },
      boxShadow: {
        'neon-glow': '0 0 20px rgba(0,212,255,0.5), 0 0 40px rgba(0,212,255,0.3)',
        'lime-glow': '0 0 20px rgba(57,255,20,0.6), 0 0 40px rgba(57,255,20,0.4)',
        'mag-glow': '0 0 20px rgba(255,0,255,0.5), 0 0 40px rgba(255,0,255,0.3)',
        'inset-neum': 'inset 4px 4px 8px rgba(255,255,255,0.1), inset -4px -4px 8px rgba(0,0,0,0.3)',
        'cyber': '0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.1)',
      },
      animation: {
        'glitch': 'glitch 0.3s infinite',
        'scanline': 'scanline 0.1s linear infinite',
        'neon-pulse': 'neonPulse 2s ease-in-out infinite alternate',
        'matrix-rain': 'matrixRain 20s linear infinite',
        'holo-float': 'holoFloat 6s ease-in-out infinite',
        'typing': 'typing 3s steps(40, end), blink-caret 0.75s step-end infinite',
      },
      keyframes: {
        glitch: {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
          '100%': { transform: 'translate(0)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        neonPulse: {
          '0%': { boxShadow: '0 0 5px rgba(0,212,255,0.5)' },
          '100%': { boxShadow: '0 0 30px rgba(0,212,255,1), 0 0 60px rgba(0,212,255,0.6)' },
        },
        holoFloat: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        typing: {
          from: { width: '0' },
          to: { width: '100%' },
        },
        'blink-caret': {
          from, to: { borderColor: 'transparent' },
          '50%': { borderColor: '#00d4ff' },
        },
        matrixRain: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '0 100%' },
        },
      },
      backgroundImage: {
        'matrix-bg': 'linear-gradient(180deg, #0a0e17 0%, #1a1b26 50%, #0d1117 100%)',
        'scanlines': 'linear-gradient(transparent 0%, rgba(0,255,136,0.03) 50%, transparent 100%)',
      },
    },
  },
  plugins: [],
};

