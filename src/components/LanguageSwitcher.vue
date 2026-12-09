<script setup>
import { useI18n } from '../i18n';

defineProps({ compact: { type: Boolean, default: false } });
const emit = defineEmits(['change']);

const { locale, setLocale } = useI18n();

const languages = [
    { code: 'en', label: 'English', short: 'EN', flag: 'us' },
    { code: 'km', label: 'ខ្មែរ', short: 'ខ្មែរ', flag: 'kh' },
];

function select(code) {
    setLocale(code);
    emit('change', code);
}
</script>

<template>
    <div class="inline-flex items-center gap-1 rounded-full border border-line bg-panel p-1" role="group" aria-label="Language">
        <button v-for="lang in languages" :key="lang.code" type="button"
                :aria-pressed="locale === lang.code" :aria-label="lang.label"
                class="flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3 text-sm font-medium transition cursor-pointer"
                :class="locale === lang.code
                    ? 'bg-accent text-accent-on shadow-sm'
                    : 'text-muted hover:bg-accent-soft hover:text-ink'"
                @click="select(lang.code)">
            <span :class="`fi fis fi-${lang.flag}`" class="rounded-full text-xl ring-1 ring-black/10" aria-hidden="true" />
            {{ compact ? lang.short : lang.label }}
        </button>
    </div>
</template>