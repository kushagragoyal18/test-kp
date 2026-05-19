/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "kp-cream": "#F7F4EB",
        "kp-pink": "#E63994",
        "kp-yellow": "#FAD02C",
        "kp-purple": "#7B4B9E",
        "kp-charcoal": "#111111",
        "mint-note": "#BFE7C8",
        "lavender-note": "#C9B5F4",
        "paper-note": "#F4E4C9",
        "blue-note": "#95D5E8",
        "pink-note": "#F17FB4",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', '"Arial Black"', "Impact", "sans-serif"],
        body: ['"Inter"', "system-ui", "sans-serif"],
        hand: ['"Patrick Hand"', '"Comic Sans MS"', "cursive"],
      },
      boxShadow: {
        doodle: "5px 6px 0 rgba(17, 17, 17, 0.22)",
        cut: "10px 12px 0 rgba(17, 17, 17, 0.18)",
      },
      backgroundImage: {
        brick:
          "linear-gradient(0deg, rgba(120, 45, 32, 0.82), rgba(120, 45, 32, 0.82)), url('/assets/brick-texture.png')",
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        ".paper-grain": {
          backgroundImage:
            "radial-gradient(rgba(17,17,17,.08) .7px, transparent .7px), radial-gradient(rgba(230,57,148,.08) .6px, transparent .6px)",
          backgroundPosition: "0 0, 9px 13px",
          backgroundSize: "18px 18px, 22px 22px",
        },
        ".torn-card": {
          clipPath:
            "polygon(0 4%, 8% 2%, 14% 5%, 25% 1%, 34% 4%, 45% 2%, 53% 5%, 65% 1%, 76% 4%, 88% 2%, 100% 5%, 98% 96%, 90% 98%, 82% 95%, 70% 99%, 58% 96%, 47% 98%, 36% 95%, 23% 99%, 13% 96%, 2% 98%)",
        },
        ".torn-right": {
          clipPath:
            "polygon(4% 0, 14% 2%, 26% 0, 38% 2%, 49% 0, 63% 2%, 74% 0, 86% 2%, 100% 0, 100% 100%, 89% 98%, 78% 100%, 66% 97%, 55% 100%, 44% 97%, 31% 100%, 18% 97%, 5% 100%, 0 96%, 2% 82%, 0 70%, 2% 55%, 0 41%, 2% 27%, 0 12%)",
        },
      });
    },
  ],
};
