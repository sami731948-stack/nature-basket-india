/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        premium: {
          brown: '#533413', /* স্ক্রিনশটের মত ডার্ক প্রিমিয়াম ব্রাউন */
          lightBrown: '#8B5A2B',
          gold: '#C5A059', /* প্রিমিয়াম গোল্ডেন কালার */
          lightGold: '#F3E5AB',
          bg: '#FAFAFA' /* ব্যাকগ্রাউন্ডের জন্য সফট হোয়াইট */
        }
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}