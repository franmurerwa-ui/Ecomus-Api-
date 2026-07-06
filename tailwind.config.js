/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6C3BFF',
        'primary-light': '#8A61FF',
        'primary-dark': '#4F1FE8',
        'primary-subtle': '#EEE8FF',
        accent: '#FF5C87',
        'accent-light': '#FF80A0',
        'accent-subtle': '#FFE8EF',
        success: '#10B981',
        'success-subtle': '#D1FAE5',
        warning: '#F59E0B',
        'warning-subtle': '#FEF3C7',
        error: '#EF4444',
        'error-subtle': '#FEE2E2',
        bg: '#F8F7FF',
        surface: '#FFFFFF',
        'surface-2': '#F4F3FF',
        border: '#E5E2F5',
        text: '#1A1033',
        'text-secondary': '#6B6585',
        'text-muted': '#9E9AB5',
      },
      fontFamily: {
        sans: ["'Inter'", 'system-ui', 'sans-serif'],
        display: ["'Outfit'", 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        sm: '0.375rem',
        md: '0.75rem',
        lg: '1rem',
        xl: '1.5rem',
        '2xl': '2rem',
      },
      boxShadow: {
        sm: '0 1px 3px rgba(108,59,255,.08), 0 1px 2px rgba(108,59,255,.05)',
        md: '0 4px 16px rgba(108,59,255,.12), 0 2px 6px rgba(108,59,255,.07)',
        lg: '0 10px 40px rgba(108,59,255,.15), 0 4px 12px rgba(108,59,255,.08)',
        xl: '0 20px 60px rgba(108,59,255,.2), 0 8px 24px rgba(108,59,255,.1)',
        card: '0 2px 12px rgba(26,16,51,.08)',
      },
      spacing: {
        '128': '32rem',
      },
      maxWidth: {
        container: '1280px',
      },
      transitionDuration: {
        '250': '250ms',
        '350': '350ms',
      },
    },
  },
  plugins: [],
}
