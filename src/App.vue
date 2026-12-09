<script setup>
import { computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import MainLayout from './layouts/MainLayout.vue';
import { GUEST_PATHS } from './router';
import { useAuthStore } from './stores/auth';

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();
// guest pages render alone; everything else lives inside the layout
const alone = computed(() => GUEST_PATHS.includes(route.path) || !auth.session);
// when the session ends (sign out, expired token), go back to the sign-in page
watch(() => auth.session, (s) => {
    if (!s && !GUEST_PATHS.includes(route.path))
        router.replace('/sign-in');
    if (s && GUEST_PATHS.includes(route.path))
        router.replace('/dashboard');
});
</script>

<template>
    <RouterView v-if="alone" />
    <MainLayout v-else />
</template>
