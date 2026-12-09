<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useI18n } from '../i18n';

defineProps({
    compact: { type: Boolean, default: false },   // true: flag + short code only
});
const emit = defineEmits(['change']);

const { locale, setLocale } = useI18n();

const LANGUAGES = [
    { code: 'en', label: 'English', short: 'EN', flag: 'gb' },
    { code: 'km', label: 'ខ្មែរ', short: 'ខ្មែរ', flag: 'kh' },
];

const open = ref(false);
const box = ref(null);

const current = computed(() => LANGUAGES.find((l) => l.code === locale.value) ?? LANGUAGES[0]);

function select(code) {
    setLocale(code);
    emit('change', code);
    open.value = false;
}

function onPointerDown(e) {
    if (box.value && !box.value.contains(e.target)) open.value = false;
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
        <button type="button"
                aria-haspopup="listbox"
                :aria-expanded="open"
                aria-label="Select language"
                class="flex items-center gap-2 rounded-full border border-line bg-panel py-1.5 pl-1.5 pr-3 text-sm font-medium transition hover:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                @click="open = !open">
            <span :class="`fi fis fi-${current.flag}`" class="rounded-full text-xl ring-1 ring-black/10" aria-hidden="true" />
            <span>{{ compact ? current.short : current.label }}</span>
            <!-- chevron -->
            <svg class="size-3.5 text-muted transition-transform duration-200"
                 :class="open && 'rotate-180'"
                 viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                 stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
            </svg>
        </button>

        <!-- Menu -->
        <Transition enter-active-class="transition duration-150 ease-out"
                    enter-from-class="-translate-y-1 opacity-0"
                    leave-active-class="transition duration-100 ease-in"
                    leave-to-class="-translate-y-1 opacity-0">
            <ul v-if="open" role="listbox" aria-label="Language"
                class="absolute right-0 z-50 mt-2 w-44 rounded-2xl border border-line bg-panel p-1.5 shadow-xl">
                <li v-for="lang in LANGUAGES" :key="lang.code">
                    <button type="button" role="option"
                            :aria-selected="lang.code === locale"
                            class="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left text-sm transition"
                            :class="lang.code === locale
                                ? 'bg-accent-soft font-semibold text-accent'
                                : 'text-ink hover:bg-page'"
                            @click="select(lang.code)">
                        <span :class="`fi fis fi-${lang.flag}`" class="rounded-full text-xl ring-1 ring-black/10" aria-hidden="true" />
                        <span class="flex-1">{{ lang.label }}</span>
                        <!-- check -->
                        <svg v-if="lang.code === locale" class="size-4" viewBox="0 0 24 24" fill="none"
                             stroke="currentColor" stroke-width="2.5" stroke-linecap="round"
                             stroke-linejoin="round" aria-hidden="true">
                            <path d="M20 6 9 17l-5-5" />
                        </svg>
                    </button>
                </li>
            </ul>
        </Transition>
    </div>
</template>