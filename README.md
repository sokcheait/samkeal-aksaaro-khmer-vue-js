# vue-js: Vue 3 + plain JavaScript

Single-file components (`.vue`) with `<script setup>`, Vue Router and Pinia. No TypeScript.
It calls the same Python API as the other frontends.

## Run
    npm install
    npm run dev          # /api is proxied to VITE_API_URL or http://localhost:8001
    npm run build        # production build in dist/

## Structure
    src/main.js          creates the app (Pinia, router)
    src/App.vue          guest pages alone, signed-in pages inside the layout
    src/router/          routes + sign-in guard
    src/stores/          Pinia: auth (session, refresh, authFetch), style, history
    src/services/        http helpers, authService (login/refresh/...), ocrService (ID card, passport, face)
    src/layouts/         AuthLayout.vue, MainLayout.vue
    src/pages/           Home, Login, Register, Dashboard, OcrPage, FaceCompare, NotFound
    src/components/      Logo.vue, Spinner.vue
    src/config/          nav, endpoints, shared Tailwind class strings
    ../public/           shared fonts, images, favicon (publicDir in vite.config.js)
