/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: '#ffffff',
        default: '#444444',
        heading: '#555555',
        accent: '#3fbbc0',
        surface: '#ffffff',
        contrast: '#ffffff',
      },
      fontFamily: {
        roboto: ['Roboto_400Regular', 'Roboto_500Medium', 'Roboto_700Bold'],
        raleway: ['Raleway_400Regular', 'Raleway_700Bold'],
        sans: ['Roboto_400Regular', 'system-ui', 'sans-serif'],

        heading: ['Raleway_700Bold', 'sans-serif'],
        subheading: ['Roboto_500Medium', 'sans-serif'],
        body: ['Roboto_400Regular', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        heading: ['2rem', { lineHeight: '2.5rem', fontWeight: '700' }],      // 32px / 40px line-height
        subheading: ['1.5rem', { lineHeight: '2rem', fontWeight: '500' }],   // 24px / 32px line-height
        body: ['0.875rem', { lineHeight: '1.25rem', fontWeight: '400' }],    // 14px / 20px line-height

        xs: ['0.75rem', { lineHeight: '1rem' }],           // 12px
        sm: ['0.875rem', { lineHeight: '1.25rem' }],       // 14px 
        base: ['1rem', { lineHeight: '1.5rem' }],          // 16px
        lg: ['1.125rem', { lineHeight: '1.75rem' }],       // 18px
        xl: ['1.25rem', { lineHeight: '1.75rem' }],        // 20px
        '2xl': ['1.5rem', { lineHeight: '2rem' }],         // 24px 
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],    // 30px
        '4xl': ['2rem', { lineHeight: '2.5rem' }],         // 32px 
        '5xl': ['3rem', { lineHeight: '1.2' }],             // 48px
        '6xl': ['3.75rem', { lineHeight: '1.2' }],          // 60px
      },
      borderRadius: {
        'none': '0px',
        'sm': '4px',      // Small - buttons, inputs
        'md': '8px',      // Medium - cards, containers
        'lg': '12px',     // Large - modals, sheets
        'xl': '16px',     // Extra large - special cards
        '2xl': '20px',    // Tab bar, featured cards
        '3xl': '24px',    // Hero sections
        'full': '9999px', // Pills, circular buttons
      },
    },
  },
  plugins: [],
}