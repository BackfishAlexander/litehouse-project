import path, { resolve } from 'path';
import { defineConfig } from 'vite';

const getBundledComponents = () => {
  const components = [
    'button',
    'container',
    'progress-tracker',
    'icon',
  ];

  const bundledComponents = { 'litehouse-demo': resolve(__dirname, '/src/index.ts') };

  components.forEach((component) => {
    bundledComponents[component] = resolve(__dirname, `/src/components/${component}/${component}.ts`);
  });

  return bundledComponents;
};

// creates esm and commonjs bundles in the dist folder
export default defineConfig({
  base: './',
  build: {
    target: ['es2019', 'es2020'],
    lib: {
      entry: path.resolve(__dirname, '/src/index.ts'),
      name: 'LitehouseDemo',
      fileName: (format, name) => (format === 'cjs' ? `cjs/${name}.cjs` : `${name}.js`),
      cssFileName: 'style',
    },
    rollupOptions: {
      input: getBundledComponents(),
      output: [
        {
          format: 'es',
          chunkFileNames: '[name]-[hash].js',
        },
        {
          format: 'cjs',
          chunkFileNames: 'cjs/[name]-[hash].cjs',
        },
      ],
    },
  },
  resolve: {
    alias: [{ find: '@', replacement: resolve(__dirname, 'src') }],
  },
});
