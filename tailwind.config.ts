import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        brutal: "6px 6px 0 #000000",
        "brutal-lg": "10px 10px 0 #000000",
        "brutal-xl": "14px 14px 0 #000000",
      },
      borderWidth: {
        3: "3px",
        5: "5px",
        6: "6px",
        7: "7px",
      },
    },
  },
  plugins: [],
}

export default config
