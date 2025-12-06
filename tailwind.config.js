const withOpacity = (variable) => {
  return ({ opacityValue }) => {
    if (opacityValue !== undefined) {
      return `rgb(var(${variable}) / ${opacityValue})`;
    }
    return `rgb(var(${variable}))`;
  };
};

module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: withOpacity('--base-color'),
        text: withOpacity('--text-color'),
        'text-secondary': withOpacity('--secondary-text-color'),
        secondary: withOpacity('--secondary-color'),
        shine: withOpacity('--bright-shine'),
      },
    },
  },
  plugins: [],
};



