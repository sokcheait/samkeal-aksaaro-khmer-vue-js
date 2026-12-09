<script setup>
import { computed } from 'vue';
import { useHistoryStore } from '../stores/history';
import { useAuthStore } from '../stores/auth';
import { TOOLS } from '../config/nav';

const auth = useAuthStore();
const store = useHistoryStore();

const total = computed(() => store.items.length);
const done = computed(() => store.items.filter((h) => h.ok));
const avg = computed(() =>
    done.value.length
        ? done.value.reduce((a, h) => a + h.seconds, 0) / done.value.length
        : 0
);
const percent = computed(() =>
    total.value ? Math.round((done.value.length / total.value) * 100) : 0
);
</script>

<template>
    <div class="space-y-10">
        <!-- Header -->
        <header class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <h1 class="font-head text-3xl font-bold tracking-tight sm:text-4xl">
                    Hello, {{ auth.user?.name }}
                </h1>
                <p class="mt-2 max-w-xl text-muted">
                    <template v-if="total === 0">
                        No scans yet. Pick a document below to read your first one.
                    </template>
                    <template v-else>
                        You have run <strong class="text-ink">{{ total }}</strong>
                        {{ total === 1 ? 'scan' : 'scans' }}.
                        <strong class="text-ink">{{ percent }}%</strong> succeeded
                        <template v-if="done.length">
                            · avg <strong class="text-ink">{{ avg.toFixed(1) }}s</strong>
                        </template>
                    </template>
                </p>
            </div>
        </header>

        <!-- Stats -->
        <section v-if="total > 0" class="grid gap-4 sm:grid-cols-3">
            <div class="rounded-2xl border border-line bg-panel p-5">
                <p class="text-sm text-muted">Total scans</p>
                <p class="mt-1 text-3xl font-bold tracking-tight">{{ total }}</p>
            </div>
            <div class="rounded-2xl border border-line bg-panel p-5">
                <p class="text-sm text-muted">Success rate</p>
                <p class="mt-1 text-3xl font-bold tracking-tight">{{ percent }}%</p>
            </div>
            <div class="rounded-2xl border border-line bg-panel p-5">
                <p class="text-sm text-muted">Average time</p>
                <p class="mt-1 text-3xl font-bold tracking-tight">
                    {{ done.length ? avg.toFixed(1) + 's' : '—' }}
                </p>
            </div>
        </section>

        <!-- Tools -->
        <section>
            <div class="mb-4 flex items-center justify-between">
                <h2 class="font-head text-xl font-bold">Scan a document</h2>
            </div>

            <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <RouterLink
                    v-for="t in TOOLS"
                    :key="t.to"
                    :to="t.to"
                    class="group rounded-2xl border border-line bg-panel p-5 transition hover:border-accent hover:shadow-sm"
                >
                    <div class="mb-4 flex items-start justify-between">
                        <span class="grid size-11 place-items-center rounded-xl bg-accent-soft text-accent">
                            <svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
                            </svg>
                        </span>
                        <svg class="size-5 text-muted transition group-hover:translate-x-0.5 group-hover:text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                    </div>

                    <p class="font-khmer text-lg font-bold" lang="km">{{ t.km }}</p>
                    <p class="mt-0.5 text-sm font-medium text-muted">{{ t.en }}</p>
                    <p class="mt-3 text-sm leading-relaxed text-muted">
                        {{ t.desc }}
                    </p>
                </RouterLink>
            </div>
        </section>

        <!-- History -->
        <section>
            <div class="mb-4 flex items-center justify-between gap-4">
                <h2 class="font-head text-xl font-bold">Recent history</h2>
                <button
                    v-if="total > 0"
                    type="button"
                    class="text-sm font-medium text-muted transition hover:text-ink"
                    @click="store.clear"
                >
                    Clear history
                </button>
            </div>

            <!-- Empty -->
            <div
                v-if="total === 0"
                class="rounded-2xl border border-dashed border-line bg-panel px-6 py-12 text-center"
            >
                <p class="text-muted">Finished scans will appear here.</p>
            </div>

            <!-- List -->
            <div v-else class="overflow-hidden rounded-2xl border border-line bg-panel">
                <ul class="divide-y divide-line">
                    <li
                        v-for="h in store.items"
                        :key="h.id"
                        class="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 px-5 py-4 sm:grid-cols-[8rem_1fr_11rem_auto] sm:items-center"
                    >
                        <!-- Type -->
                        <div class="flex items-center gap-2.5 font-medium">
                            <span
                                class="size-2.5 shrink-0 rounded-full"
                                :class="h.ok ? 'bg-ok' : 'bg-bad'"
                            />
                            {{ h.endpoint === 'id-card' ? 'ID card' : 'Passport' }}
                        </div>

                        <!-- File name -->
                        <p class="truncate text-sm text-muted">
                            {{ h.file }}
                        </p>

                        <!-- Result -->
                        <p class="text-sm" :class="h.ok ? 'text-ink' : 'text-bad'">
                            <template v-if="h.ok">
                                {{ h.lines }} lines · {{ h.seconds.toFixed(1) }}s
                            </template>
                            <template v-else>
                                {{ h.error || 'Failed' }}
                            </template>
                        </p>

                        <!-- Date -->
                        <time class="text-right text-sm text-muted">
                            {{ new Date(h.at).toLocaleDateString() }}
                        </time>
                    </li>
                </ul>
            </div>
        </section>
    </div>
</template>