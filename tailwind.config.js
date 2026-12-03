const themes = require('daisyui/src/theming/themes');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('daisyui'),
  ],
  daisyui: {
    themes: [
      {
        light: {
          ...themes.light,
          primary: '#385B88',
          'primary-content': '#FFFFFF',
          secondary: '#E4EAF3',
          'secondary-content': '#385B88',
          'base-100': '#FFFDF8',
          'base-200': '#F7F3EA',
          'base-300': '#DDD8C9',
          'base-content': '#252C24',
          info: '#385B88',
          error: '#A7293C',
          '--muted-content': '#566450',
          '--field-border': '#818B79',
        },
        dark: {
          ...themes.dark,
          primary: '#A5C3E9',
          'primary-content': '#172534',
          secondary: '#303D4E',
          'secondary-content': '#A5C3E9',
          'base-100': '#2B2C2E',
          'base-200': '#202124',
          'base-300': '#3B3E44',
          'base-content': '#F2F2F2',
          info: '#A5C3E9',
          error: '#FFB4A8',
          '--muted-content': '#B9BDC2',
          '--field-border': '#767676',
        },
      },
      'cupcake',
      'bumblebee',
      'emerald',
      'corporate',
      'synthwave',
      'retro',
      'cyberpunk',
      'valentine',
      'halloween',
      'garden',
      'forest',
      'aqua',
      'lofi',
      'pastel',
      'fantasy',
      'wireframe',
      'black',
      'luxury',
      'dracula',
      'cmyk',
      'autumn',
      'business',
      'acid',
      'lemonade',
      'night',
      'coffee',
      'winter',
    ],
    darkTheme: "dark", // name of one of the included themes for dark mode
    base: true, // applies background color and foreground color for root element by default
    styled: true, // include daisyUI colors and design decisions for all components
    utils: true, // adds responsive and modifier utility classes
    prefix: "", // prefix for daisyUI classnames (components, modifiers and responsive class names. Not colors)
    logs: true, // Shows info about daisyUI version and used config in the console when building your CSS
    themeRoot: ":root", // The element that receives theme color CSS variables
  },
};
