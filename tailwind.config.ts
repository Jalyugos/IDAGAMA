import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'sirah-mekah': '#10B981',
        'sirah-hijrah': '#F59E0B',
        'sirah-madinah': '#3B82F6',
        'sirah-khalifah': '#8B5CF6',
      },
    },
  },
  plugins: [],
}
export default config
