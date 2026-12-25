/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy:              '#071B36',
        'navy-deep':       '#040D1A',
        'deep-navy':       '#0B2344',
        gold:              '#C9A45C',
        'gold-light':      '#DFC08A',
        'gold-dark':       '#A8853D',
        'gold-accessible': '#8D6C24',
        'bg-light':        '#F7F8FA',
        'text-primary':    '#172337',
        'text-sec':        '#525D6F',
        'ink-secondary':   '#525D6F',
        whatsapp:          '#25D366',
        'whatsapp-hover':  '#1EBE59',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        inter:    ['Inter', 'sans-serif'],
        dm:       ['"DM Sans"', 'sans-serif'],
      },
      boxShadow: {
        'sm-custom':  '0 2px 12px rgba(7,27,54,0.08)',
        'md-custom':  '0 8px 32px rgba(7,27,54,0.12)',
        'lg-custom':  '0 20px 60px rgba(7,27,54,0.18)',
        'gold':       '0 6px 24px rgba(201,164,92,0.35)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A45C 0%, #DFC08A 100%)',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        scrollPulse: {
          '0%, 100%': { opacity: '0.4', transform: 'scaleY(0.8)' },
          '50%':      { opacity: '1',   transform: 'scaleY(1)' },
        },
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%':      { transform: 'translateY(-12px) rotate(1deg)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(1)' },
          '50%':      { opacity: '0.65', transform: 'scale(1.06)' },
        },
      },
      animation: {
        'scroll-pulse': 'scrollPulse 2s ease-in-out infinite',
        'fade-up':      'fadeUp 0.6s ease forwards',
        'float':        'float 4s ease-in-out infinite',
        'float-slow':   'floatSlow 6s ease-in-out infinite',
        'marquee':      'marquee 30s linear infinite',
        'shimmer':      'shimmer 3s ease-in-out infinite',
        'pulse-glow':   'pulseGlow 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
