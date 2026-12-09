<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const auth = useAuthStore();
const router = useRouter();

const open = ref(false);
const box = ref(null);

function toggle() {
    open.value = !open.value;
}

function goProfile() {
    open.value = false;
    router.push('/profile');          // change path if needed
}

function logout() {
    open.value = false;
    auth.logout();
}

function onPointerDown(e) {
    if (box.value && !box.value.contains(e.target)) {
        open.value = false;
    }
}

function onKeyDown(e) {
    if (e.key === 'Escape') open.value = false;
}

onMounted(() => {
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
});

onUnmounted(() => {
    document.removeEventListener('pointerdown', onPointerDown);
    document.removeEventListener('keydown', onKeyDown);
});
</script>

<template>
    <div ref="box" class="relative">
        <!-- Trigger -->
        <button
            type="button"
            class="flex items-center gap-2.5 rounded-xl border border-line bg-page py-1.5 pl-1.5 pr-2.5 transition hover:border-accent"
            :aria-expanded="open"
            @click="toggle"
        >
            <span class="grid size-8 place-items-center rounded-lg bg-accent text-sm font-bold text-accent-on">
                {{ (auth.user?.name || '?').charAt(0).toUpperCase() }}
            </span>

            <div class="hidden leading-tight sm:block text-left">
                <p class="max-w-[9rem] truncate text-sm font-semibold">
                    {{ auth.user?.name }}
                </p>
                <p class="text-xs text-muted">Account</p>
            </div>

            <!-- Chevron -->
            <svg
                class="size-4 text-muted transition"
                :class="open && 'rotate-180'"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
            >
                <path d="m6 9 6 6 6-6" />
            </svg>
        </button>

        <!-- Dropdown -->
        <div
            v-if="open"
            class="absolute right-0 z-50 mt-2 w-52 rounded-xl border border-line bg-panel py-1.5 shadow-xl"
        >
            <!-- User info -->
            <div class="border-b border-line px-3 py-2.5">
                <p class="truncate text-sm font-semibold">{{ auth.user?.name }}</p>
                <p class="truncate text-xs text-muted">{{ auth.user?.email }}</p>
            </div>

            <!-- Menu items -->
            <div class="py-1">
                <button
                    type="button"
                    class="flex w-full items-center gap-2.5 px-3 py-2 text-sm text-ink transition hover:bg-accent-soft"
                    @click="goProfile"
                >
                    <svg class="size-4 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                    </svg>
                    View Profile
                </button>

                <button
                    type="button"
                    class="flex w-full items-center gap-2.5 px-3 py-2 text-sm text-bad transition hover:bg-bad-soft"
                    @click="logout"
                >
                    <svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <polyline points="16 17 21 12 16 7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    Sign out
                </button>
            </div>
        </div>
    </div>
</template>