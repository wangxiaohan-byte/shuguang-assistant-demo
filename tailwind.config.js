/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        shuguang: {
          red: "#ff2442",
          ink: "#20212a",
          mist: "#f6f7fb",
          gold: "#f7a928",
          mint: "#1fbf9a",
        },
      },
      boxShadow: {
        soft: "0 14px 40px rgba(35, 38, 55, 0.10)",
        lift: "0 10px 24px rgba(255, 36, 66, 0.14)",
      },
    },
  },
  plugins: [],
};
