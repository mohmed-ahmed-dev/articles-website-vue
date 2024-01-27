/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/*.{vue,js,ts,jsx,tsx}",
    "./src/components/*.{vue,js,ts,jsx,tsx}"
  ],
  theme: {
    container: {
      DEFAULT: '15px'
    },

    screens: {
      xx : '200px',
      xs : '250px',
      sm : '500px',
      md : '768px',
      lg : '968px',
      xl : '1330px',
    },

    extend: {
      colors: {
        primary: '#774622',
        secondary: '#b6912e',
        info: '#c9ae5f',
        cocoa: '#986b4d',
        cocoa2: '#9c4912',
        cocoa3: '#693009',
        primaryMild: '#fdf4ee',
        secondaryMild: '#eee0b3'
      },
      fontFamily: {
        primary: 'Poppins',
        secondary: 'Zona Pro'
      },
      boxShadow: {
        custom1: '0px 2px 40px 0px rgba(8, 70, 78, .08)',
        custom2: '0px 0px 30px 0px rgba(8, 73, 81, .08)',
        custom3: '0px 0px 2px 2px #ddd',
      }
    },
  },
  plugins: [],
}