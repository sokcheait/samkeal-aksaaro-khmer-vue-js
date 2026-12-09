import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';

// Paths sent to the Python server. Everything else is served by Vite.
const API_PATHS = [
    'api',
    'id-card-ocr',
    'passport-ocr',
    'health',
    'requests',
    'stats',
];

export default defineConfig(({ command, mode }) => {
    const env = loadEnv(mode, '.', '');
    const target = env.VITE_API_URL || 'http://localhost:8001';

    return {
        publicDir: 'public',   // shared by every frontend in this repo
        plugins: [vue(), tailwindcss()],
        base: '/vue-js',
        server: {
            host: '0.0.0.0',
            port: 5177,
            proxy: {
                [`^/(${API_PATHS.join('|')})(/|$|\\?)`]: { target, changeOrigin: true },
            },
        },
    };
});
