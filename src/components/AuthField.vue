<script setup>
import { computed, ref } from 'vue';
import { t } from '../i18n';

const props = defineProps({
    id: { type: String, required: true },
    label: { type: String, required: true },
    modelValue: { type: String, default: '' },
    type: { type: String, default: 'text' },
    autocomplete: { type: String, default: 'off' },
    placeholder: { type: String, default: '' },
    autofocus: { type: Boolean, default: false },
});
defineEmits(['update:modelValue']);

const show = ref(false);
const isPassword = computed(() => props.type === 'password');
</script>

<template>
    <div class="space-y-1.5">
        <label :for="id" class="ml-1 block text-xs font-bold uppercase tracking-widest text-muted">{{ label }}</label>
        <div class="relative">
            <input :id="id" :value="modelValue"
                   :type="isPassword && show ? 'text' : type"
                   :autocomplete="autocomplete" :placeholder="placeholder" :autofocus="autofocus"
                   :class="isPassword && 'pr-20'"
                   class="w-full rounded-2xl border-2 border-line bg-panel px-4 py-3.5 text-base transition placeholder:text-muted/50 focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15"
                   @input="$emit('update:modelValue', $event.target.value)" />
            <button v-if="isPassword" type="button"
                    class="absolute inset-y-2 right-2 rounded-xl px-3 text-xs font-bold text-muted transition hover:bg-accent-soft hover:text-accent"
                    @click="show = !show">
                {{ show ? t('field.hide') : t('field.show') }}
            </button>
        </div>
    </div>
</template>