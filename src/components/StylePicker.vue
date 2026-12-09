<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { STYLES, useStyleStore } from '../stores/style';

const styles = useStyleStore();
const open = ref(false);
const box = ref(null);

// Color previews for each style (background, panel, accent)
const previews = {
    console:   ['#f5f5f9', '#ffffff', '#4f46e5'],
    editorial: ['#f6f1e9', '#fffdf8', '#c2410c'],
    neon:      ['#07070d', '#0f0f1a', '#22d3ee'],
    pastel:    ['#fdf2f8', '#ffffff', '#db2777'],
    ocean:     ['#eef6fb', '#ffffff', '#0369a1'],
    forest:    ['#f1f5ee', '#fcfdfa', '#2f7d4f'],
    dusk:      ['#14101f', '#1c1730', '#a78bfa'],
    mono:      ['#fafafa', '#ffffff', '#111111'],
    midnight:  ['#0d1117', '#161b22', '#58a6ff'],
};

function toggle() {
    open.value = !open.value;
}

function select(id) {
    styles.setStyle(id);
    open.value = false;
}

function onPointerDown(e) {
    if (box.value && !box.value.contains(e.target)) {
        open.value = false;
    }
}

function onKeyDown(e) {
    if (e.key === 'Escape') {
        open.value = false;
    }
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
        <!-- Trigger button -->
        <button
            type="button"
            aria-label="Change style"
            :aria-expanded="open"
            title="Style"
            class="grid size-9 place-items-center rounded-lg border border-line bg-panel text-muted transition hover:border-accent hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
            @click="toggle"
        >
            <!-- Palette icon -->
            <svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 22a10 10 0 0 1 0-20c4 0 6 3 6 5.5a3.5 3.5 0 0 1-3.5 3.5c-1 0-1.5-.5-1.5-1.5v-1" />
                <circle cx="7.5" cy="10.5" r="1.2" fill="currentColor" stroke="none" />
                <circle cx="12" cy="7.5" r="1.2" fill="currentColor" stroke="none" />
                <circle cx="16.5" cy="10.5" r="1.2" fill="currentColor" stroke="none" />
            </svg>
        </button>

        <!-- Dropdown -->
        <div
            v-if="open"
            role="listbox"
            aria-label="Style"
            class="absolute right-0 z-50 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-line bg-panel p-3 shadow-xl"
        >
            <p class="mb-2 px-1 text-[10px] font-bold uppercase tracking-widest text-muted">
                Style
            </p>

            <div class="grid grid-cols-3 gap-2">
                <button
                    v-for="s in STYLES"
                    :key="s.id"
                    type="button"
                    role="option"
                    :aria-selected="s.id === styles.style"
                    class="rounded-xl border p-1.5 text-center text-[11px] font-medium transition"
                    :class="s.id === styles.style
                        ? 'border-accent bg-accent-soft text-accent'
                        : 'border-line text-muted hover:border-accent hover:text-ink'"
                    @click="select(s.id)"
                >
                    <!-- Color preview -->
                    <span
                        class="relative mb-1.5 block h-9 overflow-hidden rounded-lg border border-line"
                        :style="{ background: previews[s.id]?.[0] || '#f1f5f9' }"
                    >
                        <span
                            class="absolute inset-x-1.5 top-1.5 h-3 rounded"
                            :style="{ background: previews[s.id]?.[1] || '#ffffff' }"
                        />
                        <span
                            class="absolute bottom-1.5 left-1.5 h-2.5 w-8 rounded-full"
                            :style="{ background: previews[s.id]?.[2] || '#6366f1' }"
                        />
                    </span>

                    {{ s.label }}
                </button>
            </div>
        </div>
    </div>
</template>