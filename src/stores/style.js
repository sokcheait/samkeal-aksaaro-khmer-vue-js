import { defineStore } from 'pinia';
import { ref } from 'vue';

export const STYLES = [
    { id: 'console',   label: 'Console' },
    { id: 'editorial', label: 'Editorial' },
    { id: 'neon',      label: 'Neon' },
    { id: 'pastel',    label: 'Pastel' },
    { id: 'ocean',     label: 'Ocean' },
    { id: 'forest',    label: 'Forest' },
    { id: 'dusk',      label: 'Dusk' },
    { id: 'mono',      label: 'Mono' },
    { id: 'midnight',  label: 'Midnight' },
];

const KEY = 'ocr_style';
const isStyle = (v) => STYLES.some((s) => s.id === v);

function load() {
    try {
        const v = localStorage.getItem(KEY);
        return isStyle(v) ? v : 'console';   // default style
    } catch {
        return 'console';
    }
}

export const useStyleStore = defineStore('style', () => {
    const style = ref(load());

    // Apply on init
    document.documentElement.dataset.style = style.value;

    function setStyle(next) {
        if (!isStyle(next)) return;
        style.value = next;
        document.documentElement.dataset.style = next;
        try {
            localStorage.setItem(KEY, next);
        } catch {
            /* ignore */
        }
    }

    return { style, setStyle };
});