import { defineConfig } from 'rolldown';

const dev = process.env.ROLLDOWN_WATCH === 'true' || process.env.ROLLUP_WATCH === 'true';

const replaceHtmlCommentRegex = {
  name: 'replace-html-comment-regex',
  transform(code) {
    if (!code.includes('/-->/g')) return null;
    return {
      code: code.replaceAll('/-->/g', '/--!?>/g'),
      map: null,
    };
  },
};

export default defineConfig({
  input: 'src/appliance-card.ts',
  tsconfig: './tsconfig.json',
  moduleTypes: {
    '.png': 'dataurl',
    '.jpg': 'dataurl',
    '.jpeg': 'dataurl',
    '.svg': 'dataurl',
    '.gif': 'dataurl',
    '.webp': 'dataurl',
  },
  plugins: [replaceHtmlCommentRegex],
  output: [
    {
      file: 'appliance-card.js',
      format: 'es',
      sourcemap: dev,
      minify: !dev,
    },
    {
      file: 'smartthings-card.js',
      format: 'es',
      sourcemap: dev,
      minify: !dev,
    },
  ],
});
