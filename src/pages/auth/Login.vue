<script setup>
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import AuthLayout from '../../layouts/AuthLayout.vue';
import AuthField from '../../components/AuthField.vue';
import Spinner from '../../components/Spinner.vue';
import LanguageSwitcher from '../../components/LanguageSwitcher.vue';
import StylePicker from '../../components/StylePicker.vue';
import CodeTyping from '../../components/code/CodeTyping.vue';
import { LOGIN_CODE } from '../../components/code/codeSamples.js';
import { useAuthStore } from '../../stores/auth';
import { t } from '../../i18n';

const auth = useAuthStore();
const router = useRouter();
const route = useRoute();
const email = ref('');
const password = ref('');
const remember = ref(false);
const busy = ref(false);
const error = ref('');

async function submit() {
    if (busy.value) return;
    if (!email.value.trim() || !password.value) {
        error.value = t('login.missing');
        return;
    }
    busy.value = true;
    error.value = '';
    try {
        await auth.login(email.value, password.value, remember.value);
        const next = String(route.query.next ?? '');
        router.replace(next.startsWith('/') ? next : '/dashboard');
    }
    catch (err) {
        error.value = err instanceof Error ? err.message : t('login.failed');
        password.value = '';
    }
    finally {
        busy.value = false;
    }
}
</script>

<template>
    <AuthLayout :title="t('login.title')" :subtitle="t('login.subtitle')" preview-label="SAMKEAL AKSAARO KHMER">
        <template #action>
            <LanguageSwitcher compact />
            <StylePicker />
        </template>

        <template #visual>
            <p class="mt-3 text-muted">Form Sign-In</p>
            <CodeTyping :lines="LOGIN_CODE" v-slot="{ done, finished }" class="mt-5"></CodeTyping>
        </template>

        <form class="space-y-5" novalidate @submit.prevent="submit">
            <AuthField id="email" v-model="email" :label="t('field.email')" type="email"
                       autocomplete="email" placeholder="you@example.com" autofocus />
            <AuthField id="password" v-model="password" :label="t('field.password')" type="password"
                       autocomplete="current-password" placeholder="••••••••" />

            <label class="flex cursor-pointer items-center gap-2.5 text-sm text-muted">
                <input v-model="remember" type="checkbox" class="size-4 accent-accent" />
                {{ t('login.remember') }}
            </label>

            <p v-if="error" role="alert"
               class="rounded-xl border border-bad/30 bg-bad-soft px-4 py-3 text-sm text-bad">{{ error }}</p>

            <button type="submit" :disabled="busy"
                    class="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-semibold text-accent-on shadow-lg shadow-accent/30 transition hover:opacity-90 disabled:opacity-60">
                <Spinner v-if="busy" />
                {{ t('login.submit') }}
            </button>
        </form>

        <template #alt-text>{{ t('login.noAccount') }}</template>
        <template #alt-link>
            <RouterLink to="/sign-up"
                        class="block w-full rounded-xl border border-line bg-panel py-3 text-center text-sm font-semibold transition hover:border-accent hover:text-accent">
                {{ t('login.register') }}
            </RouterLink>
        </template>
    </AuthLayout>
</template>