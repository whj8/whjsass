import type { Config } from 'tailwindcss';
import forms from '@tailwindcss/forms';

const config: Config = {
  /**
   * Tailwind 会扫描这些文件里出现过的类名（比如 bg-blue-500），只生成用到的 CSS。
   * 好处：打包更小、更快。
   */
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],

  theme: {
    extend: {
      // 自己加一个tailwind类：grid-cols-13
      gridTemplateColumns: {
        '13': 'repeat(13, minmax(0, 1fr))',
      },

      // 自己加3个tailwind类：text-blue-400、bg-blue-500、text-blue-600
      colors: {
        blue: {
          400: '#2589FE',
          500: '#0070F3',
          600: '#2F6FEB',
        },
      },
    },
    keyframes: {
      shimmer: {
        '100%': {
          transform: 'translateX(100%)',
        },
      },
    },
  },
  plugins: [forms],
};
export default config;
