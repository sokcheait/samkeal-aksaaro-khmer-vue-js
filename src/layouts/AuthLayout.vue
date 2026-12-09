<script setup>
import Logo from '../components/Logo.vue';

defineProps({
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
    previewLabel: { type: String, default: 'Khmer OCR' },
});
</script>

<template>
    <div class="grid min-h-dvh bg-page text-ink lg:grid-cols-[1.05fr_1fr]">
        <!-- LEFT: brand panel (desktop only) -->
        <aside class="relative hidden flex-col justify-between overflow-hidden bg-accent p-10 text-accent-on lg:flex">
            <!-- decoration -->
            <div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/25" />
            <span aria-hidden="true" class="absolute -right-24 -top-24 size-96 animate-pulse rounded-full bg-white/10 blur-2xl" />
            <span aria-hidden="true" class="absolute -bottom-32 -left-20 size-[28rem] rounded-full bg-black/15 blur-3xl" />
            <span aria-hidden="true" class="absolute right-16 top-1/2 size-40 rounded-full border border-white/25" />
            <span aria-hidden="true" class="absolute right-8 top-[55%] size-64 rounded-full border border-white/15" />

            <RouterLink to="/" class="relative flex items-center gap-3">
                <span class="grid size-11 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/30 backdrop-blur"><Logo /></span>
                <span class="font-head text-lg font-extrabold tracking-tight">Khmer OCR</span>
            </RouterLink>

            <div class="relative space-y-8">
                <p class="font-moul text-6xl leading-[1.5] drop-shadow-sm" lang="km">សម្គាល់អក្សរខ្មែរ</p>

                <div class="max-w-md overflow-hidden rounded-3xl bg-panel text-ink shadow-2xl ring-1 ring-white/20">
                    <div class="flex items-center gap-2 border-b border-line px-5 py-3">
                        <span class="size-2.5 rounded-full bg-rose-400" />
                        <span class="size-2.5 rounded-full bg-amber-400" />
                        <span class="size-2.5 rounded-full bg-emerald-400" />
                        <span class="ml-3 text-xs font-medium text-muted">{{ previewLabel }}</span>
                    </div>
                    <div class="p-6"><slot name="visual" /></div>
                </div>
            </div>

            <p class="relative text-xs text-accent-on/70">© Khmer OCR</p>
        </aside>

        <!-- RIGHT: form (no card) -->
        <div class="flex min-h-dvh flex-col">
            <header class="flex items-center justify-between gap-3 px-5 py-4 sm:px-8">
                <RouterLink to="/" class="flex items-center gap-2.5 lg:invisible">
                    <Logo />
                    <span class="font-head text-lg font-extrabold tracking-tight">Khmer OCR</span>
                </RouterLink>
                <div class="flex items-center gap-2"><slot name="action" /></div>
            </header>

            <main class="grid flex-1 place-items-center px-5 pb-10 sm:px-8">
                <div class="w-full max-w-sm">
                    <div class="mb-8">
                        <span class="mb-4 block h-1.5 w-12 rounded-full bg-accent" />
                        <h1 class="font-head text-3xl font-extrabold tracking-tight sm:text-4xl">{{ title }}</h1>
                        <p v-if="subtitle" class="mt-2 text-muted">{{ subtitle }}</p>
                    </div>

                    <slot />

                    <div class="mt-8 flex items-center gap-3 text-xs text-muted">
                        <span class="h-px flex-1 bg-line" />
                        <slot name="alt-text" />
                        <span class="h-px flex-1 bg-line" />
                    </div>
                    <div class="mt-4"><slot name="alt-link" /></div>
                </div>
            </main>
        </div>
    </div>
</template>