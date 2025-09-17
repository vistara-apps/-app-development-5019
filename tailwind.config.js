/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(220, 15%, 8%)',
        'surface': 'hsl(220, 15%, 12%)',
        'surface-light': 'hsl(220, 15%, 16%)',
        'primary': 'hsl(210, 80%, 50%)',
        'accent': 'hsl(180, 70%, 45%)',
        'success': 'hsl(140, 60%, 40%)',
        'warning': 'hsl(40, 80%, 50%)',
        'danger': 'hsl(0, 80%, 50%)',
        'text-primary': 'hsl(220, 15%, 95%)',
        'text-secondary': 'hsl(220, 15%, 70%)',
        'border': 'hsl(220, 15%, 20%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 hsla(0,0%,0%,0.05)',
        'md': '0 4px 6px -1px hsla(0,0%,0%,0.1), 0 2px 4px -2px hsla(0,0%,0%,0.1)',
        'lg': '0 10px 15px -3px hsla(0,0%,0%,0.1), 0 4px 6px -4px hsla(0,0%,0%,0.1)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'xxl': '32px',
      },
    },
  },
  plugins: [],
}