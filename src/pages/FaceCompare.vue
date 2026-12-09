<script setup>
import { onBeforeUnmount, reactive, ref, shallowRef } from 'vue';
import Spinner from '../components/Spinner.vue';
import { compareFaces } from '../services/ocrService';
import { ghostBtn, primaryBtn } from '../config/ui';

const MAX_MB = 10;
const ACCEPT = ['image/jpeg', 'image/png', 'image/webp'];
const SLOTS = [{ id: 'id', title: 'Photo on the ID' }, { id: 'selfie', title: 'Selfie' }];
const files = reactive({ id: null, selfie: null });
const previews = reactive({ id: '', selfie: '' });
const loading = ref(false);
const error = ref('');
const data = shallowRef(null);
let ac = null;
onBeforeUnmount(() => { ac?.abort(); SLOTS.forEach((s) => previews[s.id] && URL.revokeObjectURL(previews[s.id])); });

function pick(slot, e) {
    const f = e.target.files?.[0];
    if (!f)
        return;
    error.value = '';
    data.value = null;
    if (!ACCEPT.includes(f.type)) {
        error.value = 'Please choose a JPG, PNG or WebP image.';
        return;
    }
    if (f.size > MAX_MB * 1024 * 1024) {
        error.value = `Each image must be smaller than ${MAX_MB} MB.`;
        return;
    }
    if (previews[slot])
        URL.revokeObjectURL(previews[slot]);
    files[slot] = f;
    previews[slot] = URL.createObjectURL(f);
}

function cancel() { ac?.abort(); loading.value = false; }

async function compare() {
    if (!files.id || !files.selfie || loading.value)
        return;
    ac?.abort();
    const mine = (ac = new AbortController());
    loading.value = true;
    error.value = '';
    data.value = null;
    try {
        const d = await compareFaces(files.id, files.selfie, mine.signal);
        if (mine.signal.aborted)
            return;
        data.value = d;
    }
    catch (e) {
        if (mine.signal.aborted)
            return;
        error.value = e instanceof Error ? e.message : 'Compare failed.';
    }
    finally {
        if (ac === mine)
            loading.value = false;
    }
}
const unit = (n) => Math.min(100, Math.max(0, n * 100));
</script>

<template>
    <div class="space-y-10">
        <header>
            <p class="font-khmer text-lg text-muted" lang="km">ប្រៀបធៀបមុខ</p>
            <h1 class="font-head text-4xl font-bold tracking-tight">Face compare</h1>
            <p class="mt-2 max-w-xl text-lg text-muted">Check that the photo on an ID and a selfie show the same person.</p>
        </header>

        <div class="rounded-[1.75rem] bg-table p-5 text-white sm:p-6">
            <div class="grid gap-5 sm:grid-cols-2">
                <label v-for="s in SLOTS" :key="s.id" class="block cursor-pointer">
                    <span class="mb-2 block text-sm text-white/60">{{ s.title }}</span>
                    <span class="grid min-h-56 place-items-center overflow-hidden rounded-md border border-dashed border-white/25 transition hover:border-accent">
                        <img v-if="previews[s.id]" :src="previews[s.id]" :alt="s.title" class="block max-h-72 w-full object-contain" />
                        <span v-else class="px-4 text-center text-sm text-white/60">Click to choose a photo</span>
                    </span>
                    <input type="file" :accept="ACCEPT.join(',')" class="sr-only" @change="pick(s.id, $event)" />
                </label>
            </div>
        </div>

        <div class="flex flex-wrap items-center gap-3">
            <button type="button" :disabled="!files.id || !files.selfie || loading" :class="[primaryBtn, 'flex items-center gap-2']" @click="compare">
                <Spinner v-if="loading" />{{ loading ? 'Comparing' : 'Compare faces' }}
            </button>
            <button v-if="loading" type="button" :class="ghostBtn" @click="cancel">Cancel</button>
        </div>
        <p v-if="error" role="alert" class="rounded-md bg-bad-soft px-4 py-3 text-bad">{{ error }}</p>

        <section v-if="data" aria-live="polite" class="border-t border-line pt-8">
            <p class="font-head text-4xl font-bold tracking-tight" :class="data.match ? 'text-ok' : 'text-bad'">
                {{ data.match ? 'Same person' : 'Different people' }}
            </p>
            <p class="mt-2 text-lg">
                Similarity <strong>{{ data.score.toFixed(3) }}</strong>. Scores from <strong>{{ data.threshold.toFixed(3) }}</strong> count as a match.
            </p>
            <div class="relative mt-6 h-2 max-w-xl rounded-full bg-line" role="meter" aria-valuemin="0" aria-valuemax="1" :aria-valuenow="data.score" aria-label="Similarity score">
                <div class="h-full rounded-full" :class="data.match ? 'bg-ok' : 'bg-bad'" :style="{ width: unit(data.score) + '%' }" />
                <span class="absolute -top-1.5 h-5 w-0.5 bg-ink" :style="{ left: unit(data.threshold) + '%' }" />
            </div>
            <p class="mt-4 text-muted">
                {{ data.needs_review ? 'The score is close to the threshold. Compare both photos by eye before you decide.' : 'The score is clearly on one side of the threshold.' }}
            </p>
        </section>
    </div>
</template>
