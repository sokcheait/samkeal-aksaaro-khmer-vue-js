<script setup>
import { computed, onBeforeUnmount, ref, shallowRef } from 'vue';
import Spinner from '../components/Spinner.vue';
import { readDocument } from '../services/ocrService';
import { useHistoryStore } from '../stores/history';
import { PLACES } from '../config/nav';
import { ENDPOINTS } from '../config/endpoints';

const MAX_MB = 10;
const ACCEPT = ['image/jpeg', 'image/png', 'image/webp'];
const TABS = ['Fields', 'Lines', 'JSON'];
const history = useHistoryStore();

const props = defineProps({
    endpoint: { type: String, required: true }, // 'id-card' or 'passport'
});

const ep = ENDPOINTS.find((e) => e.id === props.endpoint);
const place = PLACES.find((p) => p.to === `/${ep.id}`);

const file = shallowRef(null);
const preview = ref('');
const size = ref({ w: 0, h: 0 });
const loading = ref(false);
const step = ref(0);
const error = ref('');
const result = shallowRef(null);
const raw = ref(null);
const seconds = ref(0);
const tab = ref('Fields');
const dragging = ref(false);

let ac = null;
let timer = 0;

const fields = computed(() => Object.entries(result.value ?? {}).filter(([k]) => k !== 'lines'));
const show = (v) => (typeof v === 'string' ? v : JSON.stringify(v));
const pct = (n, of) => `${(n / of) * 100}%`;

onBeforeUnmount(() => {
    ac?.abort();
    clearInterval(timer);
    if (preview.value) URL.revokeObjectURL(preview.value);
});

function pick(f) {
    if (!f) return;
    error.value = '';
    result.value = null;

    if (!ACCEPT.includes(f.type)) {
        error.value = 'Please choose a JPG, PNG or WebP image.';
        return;
    }
    if (f.size > MAX_MB * 1024 * 1024) {
        error.value = `The image must be smaller than ${MAX_MB} MB.`;
        return;
    }

    if (preview.value) URL.revokeObjectURL(preview.value);
    file.value = f;
    preview.value = URL.createObjectURL(f);
}

const onPick = (e) => pick(e.target.files?.[0]);
function onDrop(e) {
    dragging.value = false;
    pick(e.dataTransfer?.files?.[0]);
}
function onLoad(e) {
    const i = e.target;
    size.value = { w: i.naturalWidth, h: i.naturalHeight };
}

function reset() {
    ac?.abort();
    if (preview.value) URL.revokeObjectURL(preview.value);
    file.value = null;
    preview.value = '';
    result.value = null;
    error.value = '';
    loading.value = false;
}

function cancel() {
    ac?.abort();
    loading.value = false;
    clearInterval(timer);
}

async function scan() {
    const f = file.value;
    if (!f || loading.value) return;

    ac?.abort();
    const mine = (ac = new AbortController());
    loading.value = true;
    error.value = '';
    result.value = null;
    tab.value = 'Fields';
    step.value = 0;

    clearInterval(timer);
    timer = window.setInterval(() => {
        step.value = (step.value + 1) % ep.steps.length;
    }, 1800);

    const t0 = performance.now();

    try {
        const { data, raw: json } = await readDocument(ep, f, mine.signal);
        if (mine.signal.aborted) return;

        seconds.value = (performance.now() - t0) / 1000;
        raw.value = json;
        result.value = data;

        history.add({
            endpoint: ep.id,
            file: f.name,
            ok: true,
            lines: data.lines?.length ?? 0,
            seconds: seconds.value,
        });
    } catch (e) {
        if (mine.signal.aborted) return;
        error.value = e instanceof Error ? e.message : 'Scan failed.';
        history.add({
            endpoint: ep.id,
            file: f.name,
            ok: false,
            lines: 0,
            seconds: 0,
            error: error.value,
        });
    } finally {
        if (ac === mine) {
            loading.value = false;
            clearInterval(timer);
        }
    }
}
</script>

<template>
    <div class="space-y-8">
        <!-- Header -->
        <header>
            <p class="font-khmer text-base text-muted" lang="km">{{ place?.km }}</p>
            <h1 class="mt-1 font-head text-3xl font-bold tracking-tight sm:text-4xl">
                {{ ep.name }}
            </h1>
            <p class="mt-2 max-w-xl text-muted">
                {{ ep.desc }}
            </p>
        </header>

        <div class="grid gap-8 xl:grid-cols-2">
            <!-- ================= LEFT: Upload + Preview ================= -->
            <div class="space-y-4">
                <!-- Upload / Preview Card -->
                <div class="overflow-hidden rounded-2xl border border-line bg-panel">
                    <!-- Empty state -->
                    <label
                        v-if="!file"
                        class="relative flex min-h-80 cursor-pointer flex-col items-center justify-center gap-3 p-8 text-center transition"
                        :class="dragging ? 'bg-accent-soft' : 'hover:bg-page'"
                        @dragover.prevent="dragging = true"
                        @dragleave="dragging = false"
                        @drop.prevent="onDrop"
                    >
                        <div class="grid size-14 place-items-center rounded-2xl bg-accent-soft text-accent">
                            <svg class="size-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                                <path d="M12 16V4m0 0 4 4m-4-4-4 4" />
                                <path d="M20 16.5V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1.5" />
                            </svg>
                        </div>

                        <div>
                            <p class="text-base font-medium">Drop a photo here, or click to choose</p>
                            <p class="mt-1 text-sm text-muted">
                                JPG, PNG or WebP · up to {{ MAX_MB }} MB
                            </p>
                        </div>

                        <input
                            type="file"
                            :accept="ACCEPT.join(',')"
                            class="sr-only"
                            @change="onPick"
                        />
                    </label>

                    <!-- Preview state -->
                    <div v-else class="relative">
                        <div class="relative bg-page p-3">
                            <img
                                :src="preview"
                                alt="Selected document"
                                class="mx-auto block max-h-[420px] w-auto rounded-lg shadow-sm transition"
                                :class="loading && 'opacity-60'"
                                @load="onLoad"
                            />

                            <!-- Detected boxes -->
                            <template v-if="result && size.w > 0">
                                <span
                                    v-for="(l, i) in result.lines ?? []"
                                    :key="i"
                                    class="animate-box pointer-events-none absolute rounded-sm border-2 border-accent bg-accent/10"
                                    :style="{
                                        left: pct(l.box[0], size.w),
                                        top: pct(l.box[1], size.h),
                                        width: pct(l.box[2] - l.box[0], size.w),
                                        height: pct(l.box[3] - l.box[1], size.h),
                                    }"
                                />
                            </template>
                        </div>

                        <div class="flex items-center justify-between border-t border-line px-4 py-3">
                            <p class="truncate text-sm text-muted">{{ file.name }}</p>
                            <span v-if="result" class="text-xs font-medium text-ok">
                                {{ result.lines?.length ?? 0 }} lines
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Actions -->
                <div class="flex flex-wrap items-center gap-3">
                    <button
                        type="button"
                        :disabled="!file || loading"
                        class="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-on transition hover:opacity-90 disabled:opacity-50"
                        @click="scan"
                    >
                        <Spinner v-if="loading" />
                        {{ loading ? ep.steps[step] : 'Read document' }}
                    </button>

                    <button
                        v-if="loading"
                        type="button"
                        class="rounded-xl border border-line px-4 py-2.5 text-sm font-medium text-muted transition hover:bg-page hover:text-ink"
                        @click="cancel"
                    >
                        Cancel
                    </button>

                    <button
                        v-if="file && !loading"
                        type="button"
                        class="rounded-xl border border-line px-4 py-2.5 text-sm font-medium text-muted transition hover:bg-page hover:text-ink"
                        @click="reset"
                    >
                        Choose another
                    </button>
                </div>

                <!-- Error -->
                <p
                    v-if="error"
                    role="alert"
                    class="rounded-xl border border-bad/20 bg-bad-soft px-4 py-3 text-sm text-bad"
                >
                    {{ error }}
                </p>
            </div>

            <!-- ================= RIGHT: Results ================= -->
            <div class="rounded-2xl border border-line bg-panel">
                <!-- Has result -->
                <div v-if="result" class="flex h-full flex-col">
                    <!-- Tabs -->
                    <div class="flex items-center justify-between border-b border-line px-5 py-3">
                        <div class="flex gap-1">
                            <button
                                v-for="name in TABS"
                                :key="name"
                                type="button"
                                class="rounded-lg px-3 py-1.5 text-sm font-medium transition"
                                :class="tab === name
                                    ? 'bg-accent-soft text-accent'
                                    : 'text-muted hover:text-ink'"
                                @click="tab = name"
                            >
                                {{ name }}
                            </button>
                        </div>
                        <span class="text-xs text-muted">
                            {{ seconds.toFixed(1) }}s
                        </span>
                    </div>

                    <!-- Content -->
                    <div class="max-h-[32rem] flex-1 overflow-auto p-5">
                        <!-- Fields -->
                        <template v-if="tab === 'Fields'">
                            <dl v-if="fields.length" class="space-y-1">
                                <div
                                    v-for="[k, v] in fields"
                                    :key="k"
                                    class="grid gap-1 border-b border-line py-3 last:border-0 sm:grid-cols-[10rem_1fr] sm:gap-4"
                                >
                                    <dt class="text-sm capitalize text-muted">
                                        {{ k.replace(/_/g, ' ') }}
                                    </dt>
                                    <dd class="break-words font-khmer text-base font-medium">
                                        {{ show(v) || '–' }}
                                    </dd>
                                </div>
                            </dl>
                            <p v-else class="py-8 text-center text-muted">
                                No fields returned for this image.
                            </p>
                        </template>

                        <!-- Lines -->
                        <ol v-else-if="tab === 'Lines'" class="space-y-1">
                            <li
                                v-for="(l, i) in result.lines ?? []"
                                :key="i"
                                class="grid grid-cols-[2rem_1fr] gap-3 border-b border-line py-2.5 last:border-0"
                            >
                                <span class="text-sm text-muted">{{ i + 1 }}</span>
                                <span class="font-khmer">{{ l.text }}</span>
                            </li>
                        </ol>

                        <!-- JSON -->
                        <pre
                            v-else
                            class="overflow-x-auto rounded-xl bg-page p-4 font-code text-xs leading-6"
                        >{{ JSON.stringify(raw, null, 2) }}</pre>
                    </div>
                </div>

                <!-- Empty state -->
                <div v-else class="flex min-h-80 flex-col items-center justify-center p-8 text-center">
                    <div class="mb-4 grid size-14 place-items-center rounded-2xl bg-page text-muted">
                        <svg class="size-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
                        </svg>
                    </div>
                    <p class="text-lg font-medium">Results appear here</p>
                    <p class="mt-1 max-w-xs text-sm text-muted">
                        Choose a photo and read it. Fields and line boxes will show up after scanning.
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>