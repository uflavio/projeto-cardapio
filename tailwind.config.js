/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{html,js,php}",
    "!node_modules",
  ],
  theme: {
    fontFamily: {
      'sans': ['Poppins', 'sans-serif'],
    },
    extend: {
      backgroundImage: { 
        "home": "url('/assets/bg.png')"
      }
    },
  },
  plugins: [],
}

