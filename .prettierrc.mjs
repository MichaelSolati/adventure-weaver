import gtsConfig from 'gts/.prettierrc.json' with {type: 'json'};

const config = {
  plugins: ['prettier-plugin-tailwindcss'],
  tailwindConfig: './tailwind.config.ts',
  ...gtsConfig
};

export default config;
