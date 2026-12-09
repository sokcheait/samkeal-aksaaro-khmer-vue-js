<script setup>
import { ref, onMounted } from 'vue';

const props = defineProps({
    compact: { type: Boolean, default: false }
});

const emit = defineEmits(['change']);

const locale = ref('en');

const languages = [
    { code: 'en', label: 'English', short: 'EN' },
    { code: 'km', label: 'ខ្មែរ', short: 'ខ្មែរ' },
];

function setLocale(code) {
    locale.value = code;
    localStorage.setItem('locale', code);
    document.documentElement.lang = code === 'km' ? 'km' : 'en';
    emit('change', code);
}

onMounted(() => {
    const saved = localStorage.getItem('locale');
    if (saved === 'en' || saved === 'km') {
        setLocale(saved);
    } else {
        const browser = navigator.language.startsWith('km') ? 'km' : 'en';
        setLocale(browser);
    }
});
</script>

<template>
    <div class="inline-flex items-center rounded-xl border border-line bg-panel p-1">
        <button
            v-for="lang in languages"
            :key="lang.code"
            type="button"
            class="rounded-lg px-3 py-1.5 text-sm font-medium transition"
            :class="locale === lang.code
                ? 'bg-accent text-accent-on shadow-sm'
                : 'text-muted hover:text-ink'"
            @click="setLocale(lang.code)"
        >
            {{ compact ? lang.short : lang.label }}
        </button>
    </div>
</template>