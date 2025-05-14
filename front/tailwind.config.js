module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        grass: "#4caf50",
        sky: "#87ceeb",
        oak: "#8b5a2b",
        night: "#0b1d3a",
        snow: "#f5f5f5",
        deepBlack: "#030001",
      },
      fontFamily: {
        medieval: ["MedievalSharp", "serif"],
      },
      animation: {
        glowEffect: "glowEffect 3s infinite alternate",
        skyMove: "skyMove 6s infinite linear",
        fadeText: "fadeText 3s ease-in-out forwards",
        fadeImage: "fadeImage 1s ease-in-out forwards",
        slideUp: "slideUp 2s ease-out forwards",
        fadeSlide: "fadeText 3s ease-in-out forwards, slideUp 3s ease-out forwards",
        starsFadeA: "starsFadeA 3s ease-in-out infinite alternate",
        starsFadeB: "starsFadeB 3s ease-in-out infinite alternate",
      },
      keyframes: {
        starsFadeA: {
          "0%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
        starsFadeB: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        skyMove: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        fadeText: {
          "0%": { color: "#030001" },
          "100%": { color: "#f5f5f5" },
        },
        fadeImage: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(50px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        glowEffect: {
          "0%": { boxShadow: "0 0 10px #8b5a2b, 0 0 20px #8b5a2b" },
          "100%": { boxShadow: "0 0 20px #0b1d3a, 0 0 40px #0b1d3a" },
        },
      },
    },
  },
  plugins: [],
};
