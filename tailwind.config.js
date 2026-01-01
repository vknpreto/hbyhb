/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'brand-white': '#FFFFFF',
                'brand-black': '#111111',
                'brand-red': '#D32F2F',
                'brand-green': '#2E7D32',
                'brand-gray': '#F5F5F5',
            },
            fontFamily: {
                'sans': ['Inter', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
