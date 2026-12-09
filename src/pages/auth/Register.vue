<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import AuthLayout from '../../layouts/AuthLayout.vue';
import AuthField from '../../components/AuthField.vue';
import Spinner from '../../components/Spinner.vue';
import LanguageSwitcher from '../../components/LanguageSwitcher.vue';
import StylePicker from '../../components/StylePicker.vue';
import CodeTyping from '../../components/code/CodeTyping.vue';
import { REGISTER_CODE } from '../../components/code/codeSamples.js';
import { useAuthStore } from '../../stores/auth';
import { t } from '../../i18n';

const FIELDS = [
    { key: 'name', label: 'field.name', type: 'text', auto: 'name', ph: 'field.namePh' },
    { key: 'email', label: 'field.email', type: 'email', auto: 'email', ph: null },
    { key: 'password', label: 'field.password', type: 'password', auto: 'new-password', ph: 'field.passwordNew' },
    { key: 'confirm', label: 'field.confirm', type: 'password', auto: 'new-password', ph: 'field.confirmPh' },
];
const STEPS = [1, 2, 3];   // keys: register.step{n}.title / .text

const auth = useAuthStore();
const router = useRouter();
const f = reactive({ name: '', email: '', password: '', confirm: '' });
const busy = ref(false);
const error = ref('');

async function submit() {
    if (busy.value) return;
    if (!f.name.trim() || !f.email.trim() || !f.password) { error.value = t('register.fillAll'); return; }
    if (f.password.length < 8) { error.value = t('register.short'); return; }
    if (f.password !== f.confirm) { error.value = t('register.mismatch'); return; }
    busy.value = true;
    error.value = '';
    try {
        await auth.register({ name: f.name, email: f.email, password: f.password });
        router.replace('/dashboard');
    }
    catch (err) {
        error.value = err instanceof Error ? err.message : t('register.failed');
    }
    finally {
        busy.value = false;
    }
}
</script>

<template>
    <AuthLayout :title="t('register.title')" :subtitle="t('register.subtitle')" preview-label="SAMKEAL AKSAARO KHMER">
        <template #action>
            <LanguageSwitcher compact />
            <StylePicker />
        </template>

        <template #visual>
            <p class="mt-3 text-muted">Form Sign-Up</p>
            <CodeTyping :lines="REGISTER_CODE" v-slot="{ done, finished }" class="mt-5"></CodeTyping>
        </template>

        <form class="space-y-5" novalidate @submit.prevent="submit">
            <AuthField v-for="fld in FIELDS" :key="fld.key" :id="fld.key" v-model="f[fld.key]"
                       :label="t(fld.label)" :type="fld.type" :autocomplete="fld.auto"
                       :placeholder="fld.ph ? t(fld.ph) : 'you@example.com'" />

            <p v-if="error" role="alert"
               class="rounded-xl border border-bad/30 bg-bad-soft px-4 py-3 text-sm text-bad">{{ error }}</p>

            <button type="submit" :disabled="busy"
                    class="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-semibold text-accent-on shadow-lg shadow-accent/30 transition hover:opacity-90 disabled:opacity-60">
                <Spinner v-if="busy" />
                {{ t('register.submit') }}
            </button>
        </form>

        <template #alt-text>{{ t('register.have') }}</template>
        <template #alt-link>
            <RouterLink to="/sign-in"
                        class="block w-full rounded-xl border border-line bg-panel py-3 text-center text-sm font-semibold transition hover:border-accent hover:text-accent">
                {{ t('nav.signin') }}
            </RouterLink>
        </template>
    </AuthLayout>
</template>