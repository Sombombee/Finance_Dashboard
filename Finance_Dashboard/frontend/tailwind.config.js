export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: "#0B0E14",        // Main deep background
          card: "#161B22",      // Card container background
          nav: "#0F131C",       // Top navigation bar background
          hover: "#1F2633",     // Hover state for cards/buttons
          border: "#212836",    // Subtle borders
        },
        brand: {
          blue: "#00A3FF",      // Bright blue accent (like MangaFire's Sign In button)
          cyan: "#00E5FF",      // Cyan highlight
        }
      },
    },
  },
  plugins: [],
}