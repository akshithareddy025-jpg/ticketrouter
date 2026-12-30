import { defineConfig, mergeConfig } from 'vite';
import baseConfig from './vite.config.js';
export default defineConfig((env) => {
  const resolved = typeof baseConfig === 'function' ? baseConfig(env) : baseConfig;
  return mergeConfig(resolved, {
    server: {
      host: '0.0.0.0',
      port: 5173,
      strictPort: true,
      allowedHosts: true,
      hmr: false,
      proxy: {
        '/api': { target: 'http://127.0.0.1:8000', changeOrigin: true },
        '/health': { target: 'http://127.0.0.1:8000', changeOrigin: true },
        '/docs': { target: 'http://127.0.0.1:8000', changeOrigin: true },
        '/openapi.json': { target: 'http://127.0.0.1:8000', changeOrigin: true },
      },
    },
  });
});
