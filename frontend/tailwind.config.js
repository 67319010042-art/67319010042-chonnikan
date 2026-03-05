// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [
//     "./components/**/*.{vue,js,ts}",
//     "./layouts/**/*.vue",
//     "./pages/**/*.vue",
//     "./plugins/**/*.{js,ts}",
//     "./app.vue"
//   ],
//   theme: { extend: {} },
//   plugins: []
// }
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{vue,js,ts}",
    "./layouts/**/*.{vue,js,ts}",
    "./pages/**/*.{vue,js,ts}",
    "./app.vue",
    "./plugins/**/*.{js,ts}",
  ],
  theme: { extend: {} },
  plugins: [require("daisyui")],           // <— เพิ่มบรรทัดนี้
  // (ไม่บังคับ) ตั้งธีมเริ่มต้น/รายการธีม
  daisyui: {
    themes: [
      // override default `light` with our green/yellow/orange palette
      {
        light: {
          primary: "#22c55e",         // green
          "primary-focus": "#16a34a",
          "primary-content": "#ffffff",
          secondary: "#fbbf24",       // yellow
          "secondary-focus": "#f59e0b",
          "secondary-content": "#000000",
          accent: "#fb923c",          // orange
          "accent-focus": "#f97316",
          "accent-content": "#ffffff",
          neutral: "#3d4451",
          "base-100": "#ffffff",
          "base-200": "#f9fafb",
          "base-300": "#d1d5db",
          "base-content": "#1f2937",
        },
      },
      "dark",
      "corporate",
    ],
    darkTheme: "dark",
  },
}
