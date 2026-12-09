<script setup>
import { useRoute } from 'vue-router';
import Logo from '../components/Logo.vue';
import LanguageSwitcher from '../components/LanguageSwitcher.vue';
import StylePicker from '../components/StylePicker.vue';
import UserMenu from '../components/UserMenu.vue';
import { useAuthStore } from '../stores/auth';
import { PLACES } from '../config/nav';

const route = useRoute();
const auth = useAuthStore();
</script>

<template>
    <div class="flex min-h-dvh bg-page text-ink">
        <!-- ========== LEFT SIDEBAR ========== -->
        <aside class="sticky top-0 flex h-dvh w-60 shrink-0 flex-col border-r border-line bg-panel">
            <!-- Logo -->
            <div class="flex items-center gap-3 border-b border-line px-5 py-5">
                <RouterLink to="/dashboard" class="flex items-center gap-3">
                    <Logo />
                    <span class="font-head text-lg font-bold tracking-tight">Khmer OCR</span>
                </RouterLink>
            </div>

            <!-- Navigation -->
            <nav aria-label="Main" class="flex-1 space-y-1 overflow-y-auto px-3 py-4">
                <RouterLink
                    v-for="p in PLACES"
                    :key="p.to"
                    :to="p.to"
                    :aria-current="route.path === p.to ? 'page' : undefined"
                    class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition"
                    :class="route.path === p.to
                        ? 'bg-accent text-accent-on shadow-sm'
                        : 'text-muted hover:bg-accent-soft hover:text-ink'"
                >
                    <span class="flex-1">{{ p.en }}</span>
                    <span class="font-khmer text-xs opacity-70" lang="km">{{ p.km }}</span>
                </RouterLink>
            </nav>
        </aside>

        <!-- ========== RIGHT SIDE ========== -->
        <div class="flex min-w-0 flex-1 flex-col">
            <!-- Header -->
            <header class="sticky top-0 z-30 flex items-center justify-end gap-2 border-b border-line bg-panel/80 px-5 py-3 backdrop-blur-xl sm:gap-3 sm:px-6">
                <!-- Language -->
                <LanguageSwitcher compact />

                <!-- Style Picker -->
                <StylePicker />

                <!-- Profile -->
                <UserMenu />
            </header>

            <!-- Content -->
            <main class="flex-1 overflow-y-auto p-5 sm:p-6 lg:p-8">
                <div class="mx-auto max-w-5xl">
                    <RouterView :key="route.path" />
                </div>
            </main>

            <!-- Footer -->
            <footer class="border-t border-line px-6 py-4 text-center text-sm text-muted">
                The first request after a pause can take longer while the models load.
            </footer>
        </div>
    </div>
</template>