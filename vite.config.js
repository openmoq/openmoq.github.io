import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    enhancedImages(),
    sveltekit({
      preprocess: vitePreprocess(),
      adapter: adapter({
        pages: 'build',
      }),
      paths: {
        base: /** @type {'' | `/${string}`} */ (
          process.argv.includes('dev') ? '' : process.env.BASE_PATH || ''
        )
      },
      alias: {
        $lib: './src/lib',
        $assets: './src/assets',
        $images: './src/images',
        $icons: './src/icons',
        $logos: './src/logos'
      }
    })
  ]
});
