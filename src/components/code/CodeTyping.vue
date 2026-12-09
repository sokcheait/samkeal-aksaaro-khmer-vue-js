<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { LOGIN_CODE } from './codeSamples.js';

const props = defineProps({
    lines: { type: Array, default: () => LOGIN_CODE },
    speed: { type: Number, default: 38 },   // ms per character
    hold: { type: Number, default: 3200 },  // pause before it restarts
});

const KIND = {
    tag: 'text-accent',
    attr: 'text-amber-500',
    str: 'text-emerald-500',
    p: 'text-muted',
    txt: 'text-ink',
};

const total = computed(() =>
    props.lines.reduce((n, line) => n + line.reduce((m, [s]) => m + s.length, 0), 0));

const typed = ref(0);
let timer;
let wait;

function tick() {
    if (typed.value < total.value) {
        typed.value++;
        timer = setTimeout(tick, props.speed + Math.random() * 30);
    }
    else {
        wait = setTimeout(() => { typed.value = 0; tick(); }, props.hold);
    }
}

onMounted(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) typed.value = total.value;
    else tick();
});
onBeforeUnmount(() => { clearTimeout(timer); clearTimeout(wait); });

// what to draw right now
const view = computed(() => {
    let left = typed.value;
    let done = 0;
    const lines = [];
    for (const line of props.lines) {
        const full = line.reduce((m, [s]) => m + s.length, 0);
        if (left <= 0) break;
        const toks = [];
        let used = 0;
        for (const [text, kind] of line) {
            if (left <= 0) break;
            const part = text.slice(0, left);
            toks.push({ text: part, kind });
            left -= part.length;
            used += part.length;
        }
        lines.push(toks);
        if (used === full) done++;
    }
    return {
        lines,
        done,                                   // number of finished lines
        last: lines.length - 1,                 // line that holds the cursor
        finished: typed.value >= total.value,
    };
});
</script>

<template>
    <div>
        <div class="min-h-[15.5rem] overflow-x-auto rounded-xl border border-line bg-page p-4 font-mono text-xs leading-6 shadow-inner">
            <div v-for="(line, i) in view.lines" :key="i" class="whitespace-pre">
                <span v-for="(tok, j) in line" :key="j" :class="KIND[tok.kind]">{{ tok.text }}</span>
                <span v-if="i === view.last" class="cursor text-accent" aria-hidden="true" />
            </div>
            <span v-if="!view.lines.length" class="cursor text-accent" aria-hidden="true" />
        </div>

        <!-- live preview: the page passes its own markup and reads `done` / `finished` -->
        <slot :done="view.done" :finished="view.finished" />
    </div>
</template>

<style scoped>
.cursor {
    display: inline-block;
    width: .55ch;
    height: 1.1em;
    vertical-align: text-bottom;
    background: currentColor;
    animation: blink 1s steps(1) infinite;
}
@keyframes blink { 50% { opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
    .cursor { animation: none; }
}
</style>