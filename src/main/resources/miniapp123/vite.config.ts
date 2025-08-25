import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    server: {
        host: true,          // слушает все интерфейсы (localhost + внешний доступ)
        port: 5173,          // порт для dev-сервера
        strictPort: true,    // не переключать порт, если занят
        allowedHosts: ['d26d861d708ca899e1195772c21d259b.serveo.net'] // разрешить все внешние хосты (serveo, ngrok и т.д.)
    },
    build: {
        outDir: 'dist',      // папка сборки
    }
});
