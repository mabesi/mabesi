/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./index.html', './js/script.js'],
    theme: {
        extend: {
            colors: {
                'bg-deep-black': '#000000',
                'bg-card-dark': '#0F0F0F',
                'accent-lime': '#84CC16',
                'accent-yellow': '#FBBF24',
                'text-light': '#F3F4F6',
                'text-muted': '#A3A3A3'
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif']
            },
            boxShadow: {
                'custom': '0 4px 15px rgba(0, 0, 0, 0.6)',
                'lime-glow': '0 0 10px rgba(132, 204, 22, 0.5)'
            },
            keyframes: {
                pulseEffect: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.7' }
                }
            },
            animation: {
                'pulse-slow': 'pulseEffect 4s cubic-bezier(0.4, 0, 0.6, 1) infinite'
            }
        }
    },
    plugins: []
};
