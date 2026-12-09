import { defineStore } from 'pinia';
import { ref } from 'vue';

const KEY = 'ocr_history';
const MAX = 50;

function load() {
    try {
        return JSON.parse(localStorage.getItem(KEY) ?? '[]');
    }
    catch {
        return [];
    }
}

export const useHistoryStore = defineStore('history', () => {
    const items = ref(load());
    const save = () => { try {
        localStorage.setItem(KEY, JSON.stringify(items.value));
    }
    catch { /* ignore */ } };
    function add(item) {
        items.value = [{ ...item, id: crypto.randomUUID(), at: Date.now() }, ...items.value].slice(0, MAX);
        save();
    }
    function clear() { items.value = []; save(); }
    return { items, add, clear };
});
