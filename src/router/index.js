import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import Home from '../pages/Home.vue';
import Login from '../pages/auth/Login.vue';
import Register from '../pages/auth/Register.vue';
import Dashboard from '../pages/Dashboard.vue';
import OcrPage from '../pages/OcrPage.vue';
import FaceCompare from '../pages/FaceCompare.vue';
import NotFound from '../pages/NotFound.vue';

export const GUEST_PATHS = ['/', '/sign-in', '/sign-up'];

export const router = createRouter({
    // '/' in dev, '/vue-js/' in the Docker/Vercel build
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        { path: '/', component: Home },
        { path: '/sign-in', component: Login },
        { path: '/sign-up', component: Register },
        { path: '/dashboard', component: Dashboard },
        { path: '/id-card', component: OcrPage, props: { endpoint: 'id-card' } },
        { path: '/passport', component: OcrPage, props: { endpoint: 'passport' } },
        { path: '/face-compare', component: FaceCompare },
        { path: '/:pathMatch(.*)*', component: NotFound },
    ],
});

// signed out -> sign-in (remembering where you wanted to go); signed in -> skip the guest pages
router.beforeEach((to) => {
    const signedIn = !!useAuthStore().session;
    const guestPage = GUEST_PATHS.includes(to.path);
    if (!signedIn && !guestPage) {
        return { path: '/sign-in', query: to.path === '/' ? {} : { next: to.fullPath } };
    }
    if (signedIn && guestPage)
        return '/dashboard';
});

// Vue Router shows the home page as '/vue-js/'. Put the slash-less address back.
const BARE_BASE = import.meta.env.BASE_URL.replace(/\/$/, '');   // '' in dev, '/vue-js' in the build

router.afterEach((to) => {
    if (BARE_BASE && to.path === '/') {
        history.replaceState(history.state, '', BARE_BASE + to.fullPath.slice(1));
    }
});