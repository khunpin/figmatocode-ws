/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{html,js,ts,jsx,tsx}",
    "./.storybook/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand: Olive Green
        olive: {
          50:  "#f6f7ee",
          100: "#eaedd4",
          200: "#d3daaa",
          300: "#b6c277",
          400: "#98a84e",
          500: "#7c8e34", // Primary Brand Color
          600: "#627120",
          700: "#4b571a",
          800: "#3c4518",
          900: "#333b17",
          950: "#1a1f0b",
        },
        // Neutral (warm-tinted, เข้ากับ olive ได้ดี)
        sand: {
          50:  "#fafaf5",
          100: "#f2f2e8",
          200: "#e5e5d0",
          300: "#d0d0b0",
          400: "#b0b090",
          500: "#909070",
          600: "#707055",
          700: "#585840",
          800: "#404030",
          900: "#282820",
          950: "#141410",
        },
        // Semantic Tokens
        brand: {
          DEFAULT:    "#7c8e34", // olive-500
          light:      "#98a84e", // olive-400
          dark:       "#627120", // olive-600
          subtle:     "#eaedd4", // olive-100
          foreground: "#ffffff",
        },
        surface: {
          DEFAULT: "#fafaf5",   // sand-50
          raised:  "#ffffff",
          overlay: "#f2f2e8",   // sand-100
          sunken:  "#e5e5d0",   // sand-200
        },
        content: {
          DEFAULT:  "#282820",  // sand-900
          secondary:"#585840",  // sand-700
          tertiary: "#909070",  // sand-500
          inverse:  "#ffffff",
          disabled: "#b0b090",  // sand-400
        },
        border: {
          DEFAULT: "#d0d0b0",   // sand-300
          strong:  "#909070",   // sand-500
          focus:   "#7c8e34",   // olive-500
        },
        feedback: {
          success:        "#4a7c59",
          "success-light":"#e8f4ec",
          warning:        "#a07c2a",
          "warning-light":"#fdf3dc",
          error:          "#8f3c3c",
          "error-light":  "#fde8e8",
          info:           "#3c6a8f",
          "info-light":   "#e8f0fd",
        },
      },

      fontFamily: {
        sans:  ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Georgia", "ui-serif", "serif"],
        mono:  ["JetBrains Mono", "ui-monospace", "monospace"],
      },

      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "1rem" }],     // 10px
        xs:    ["0.75rem",  { lineHeight: "1.125rem" }], // 12px
        sm:    ["0.875rem", { lineHeight: "1.375rem" }], // 14px
        base:  ["1rem",     { lineHeight: "1.625rem" }], // 16px
        lg:    ["1.125rem", { lineHeight: "1.75rem" }],  // 18px
        xl:    ["1.25rem",  { lineHeight: "1.875rem" }], // 20px
        "2xl": ["1.5rem",   { lineHeight: "2rem" }],     // 24px
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }],  // 30px
        "4xl": ["2.25rem",  { lineHeight: "2.75rem" }],  // 36px
        "5xl": ["3rem",     { lineHeight: "3.5rem" }],   // 48px
        "6xl": ["3.75rem",  { lineHeight: "4.25rem" }],  // 60px
      },

      spacing: {
        // Tailwind default 4px base scale ใช้ได้เลย
        // เพิ่ม custom spacing สำหรับ layout
        "4.5": "1.125rem", // 18px
        "13":  "3.25rem",  // 52px
        "15":  "3.75rem",  // 60px
        "18":  "4.5rem",   // 72px
        "22":  "5.5rem",   // 88px
        "26":  "6.5rem",   // 104px
        "30":  "7.5rem",   // 120px
      },

      borderRadius: {
        "2xs": "0.125rem", // 2px
        xs:    "0.25rem",  // 4px
        sm:    "0.375rem", // 6px
        md:    "0.5rem",   // 8px
        lg:    "0.75rem",  // 12px
        xl:    "1rem",     // 16px
        "2xl": "1.25rem",  // 20px
        "3xl": "1.5rem",   // 24px
        pill:  "9999px",
      },

      boxShadow: {
        xs:   "0 1px 2px 0 rgb(0 0 0 / 0.04)",
        sm:   "0 1px 3px 0 rgb(0 0 0 / 0.08), 0 1px 2px -1px rgb(0 0 0 / 0.06)",
        md:   "0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.06)",
        lg:   "0 10px 15px -3px rgb(0 0 0 / 0.08), 0 4px 6px -4px rgb(0 0 0 / 0.05)",
        xl:   "0 20px 25px -5px rgb(0 0 0 / 0.08), 0 8px 10px -6px rgb(0 0 0 / 0.05)",
        "brand-sm": "0 2px 8px -1px rgb(124 142 52 / 0.3)",
        "brand-md": "0 4px 16px -2px rgb(124 142 52 / 0.25)",
        "brand-lg": "0 8px 32px -4px rgb(124 142 52 / 0.2)",
      },
    },
  },
  plugins: [],
};
