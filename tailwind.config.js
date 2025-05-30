// tailwind.config.js
export default {
  content: [
    "./src/app/page.jsx",
    "./app/agent/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2D3691",
        "primary-light": "#EAEBF4",
        "primary-grey": "#f5f5f5",
        secondary: "#7F7F7F",
        "secondary-light": "#C5C5C5",
        "orange-primary": "#F26422",
        "orange-light": "#FFEFE7"
      }
    }
  },
  plugins: []
};
