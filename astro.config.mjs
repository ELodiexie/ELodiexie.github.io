import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://elodiexie.github.io',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  vite: {
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [{ name: 'three-core', test: /three[.]core[.]js$/ }],
          },
        },
      },
    },
  },
});
