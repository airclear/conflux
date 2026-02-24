import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
        proxy: {
          // 代理 DashScope API 请求
          '/v1': {
            target: 'https://coding.dashscope.aliyuncs.com',
            changeOrigin: true,
            secure: false,
            configure: (proxy) => {
              proxy.on('proxyReq', (proxyReq, req) => {
                // 从请求头中获取 API key 并添加到代理请求
                const apiKey = req.headers['x-api-key'] as string;
                if (apiKey) {
                  proxyReq.setHeader('Authorization', `Bearer ${apiKey}`);
                }
              });
              proxy.on('proxyRes', (proxyRes, req) => {
                // 确保响应头包含 CORS 头
                proxyRes.headers['Access-Control-Allow-Origin'] = '*';
              });
            }
          },
          // 代理其他 OpenAI 兼容 API 请求
          '/openai': {
            target: 'https://coding.dashscope.aliyuncs.com',
            changeOrigin: true,
            secure: false,
            configure: (proxy) => {
              proxy.on('proxyReq', (proxyReq, req) => {
                const apiKey = req.headers['x-api-key'] as string;
                if (apiKey) {
                  proxyReq.setHeader('Authorization', `Bearer ${apiKey}`);
                }
              });
              proxy.on('proxyRes', (proxyRes, req) => {
                proxyRes.headers['Access-Control-Allow-Origin'] = '*';
              });
            }
          }
        },
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: './test/setup.ts',
        coverage: {
          provider: 'v8',
          reporter: ['text', 'json', 'html'],
        },
      },
    } as any;
});
