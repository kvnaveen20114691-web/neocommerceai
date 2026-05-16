/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'ui-sans-serif', 'system-ui']
      },
      colors: {
        void: '#050816',
        ink: '#0a1024',
        neon: '#00e5ff',
        plasma: '#d946ef',
        acid: '#a3ff12',
        graphite: '#141a31'
      },
      boxShadow: {
        glow: '0 0 30px rgba(0, 229, 255, 0.22)',
        plasma: '0 0 32px rgba(217, 70, 239, 0.24)'
      },
      backgroundImage: {
        'mesh-grid': 'linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)',
        'radial-neon': 'radial-gradient(circle at top left, rgba(0,229,255,.22), transparent 32%), radial-gradient(circle at 80% 20%, rgba(217,70,239,.18), transparent 30%), radial-gradient(circle at 40% 90%, rgba(163,255,18,.11), transparent 24%)'
      }
    }
  },
  plugins: []
};
