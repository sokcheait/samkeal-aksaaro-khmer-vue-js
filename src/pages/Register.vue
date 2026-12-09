<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import Logo from '../components/Logo.vue';
import Spinner from '../components/Spinner.vue';
import { useAuthStore } from '../stores/auth';

const FIELDS = [
    { key: 'name', text: 'Name', type: 'text', auto: 'name' },
    { key: 'email', text: 'Email', type: 'email', auto: 'email' },
    { key: 'password', text: 'Password', type: 'password', auto: 'new-password' },
    { key: 'confirm', text: 'Confirm password', type: 'password', auto: 'new-password' },
];
const STEPS = [
    ['Create an account', 'Sign up with your name and email.'],
    ['Sign in', 'The API returns a short-lived access token.'],
    ['Send the image', 'Post the photo with the token in the header.'],
];
const auth = useAuthStore();
const router = useRouter();
const f = reactive({ name: '', email: '', password: '', confirm: '' });
const show = ref(false);
const busy = ref(false);
const error = ref('');

// pill-shaped fields, same look as the Login and Home pages
const field = 'w-full rounded-full border border-line bg-page px-5 py-3.5 text-base transition placeholder:text-muted/60 focus:border-accent focus:bg-panel focus:outline-none focus:ring-4 focus:ring-accent/15';
const fieldLabel = 'ml-4 text-xs font-bold uppercase tracking-widest text-muted';

async function submit() {
    if (busy.value)
        return;
    if (!f.name.trim() || !f.email.trim() || !f.password) {
        error.value = 'Fill in every field.';
        return;
    }
    if (f.password.length < 8) {
        error.value = 'Password must be at least 8 characters.';
        return;
    }
    if (f.password !== f.confirm) {
        error.value = 'Passwords do not match.';
        return;
    }
    busy.value = true;
    error.value = '';
    try {
        await auth.register({ name: f.name, email: f.email, password: f.password });
        router.replace('/dashboard');
    }
    catch (err) {
        error.value = err instanceof Error ? err.message : 'Registration failed.';
    }
    finally {
        busy.value = false;
    }
}
</script>

<template>
    <div class="flex min-h-dvh flex-col p-3 sm:p-5">
        <!-- TOP BAR: floating pills -->
        <header class="flex items-center justify-between gap-3">
            <RouterLink to="/" class="flex items-center gap-2.5 rounded-full bg-panel px-5 py-3 shadow-sm">
                <Logo />
                <span class="font-head text-xl font-extrabold tracking-tight">Khmer OCR</span>
            </RouterLink>
            <div class="flex items-center gap-2 rounded-full bg-panel p-2 shadow-sm">
                <span class="hidden px-3 text-sm text-muted sm:block">Already registered?</span>
                <RouterLink to="/sign-in" class="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-on transition hover:opacity-90">Sign in</RouterLink>
            </div>
        </header>

        <main class="mt-5 grid flex-1 gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <!-- LEFT: hero card with the three steps (desktop only) -->
            <section class="hidden rounded-[2rem] bg-panel p-5 shadow-sm lg:block">
                <div class="relative h-full min-h-[32rem] overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-orange-200 via-orange-400 to-teal-700">
                    <svg class="absolute inset-x-0 bottom-0 h-3/4 w-full" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true">
                        <path d="M0 200V120L60 60l50 50 60-80 70 90 60-50 100 90v50z" fill="#0f4c5c" opacity=".55" />
                        <path d="M0 200V150l80-40 70 50 90-60 160 70v30z" fill="#7c2d12" opacity=".5" />
                    </svg>

                    <div class="relative px-8 pt-10">
                        <div class="relative inline-block">
                            <p class="hero-reveal font-moul text-7xl leading-[1.6] text-white drop-shadow" lang="km">អក្សរ<br />ខ្មែរ</p>
                            <span class="hero-scan" aria-hidden="true" />
                        </div>
                    </div>

                    <div class="absolute bottom-6 left-6 right-6 max-w-sm rounded-[1.5rem] bg-white p-5 text-slate-900 shadow-xl">
                        <h2 class="font-head text-xl font-bold tracking-tight">Start in three steps</h2>
                        <ol class="mt-4 space-y-3">
                            <li v-for="(s, i) in STEPS" :key="s[0]" class="flex items-start gap-3">
                                <span class="grid size-8 shrink-0 place-items-center rounded-full bg-accent font-head text-sm font-bold text-accent-on">{{ i + 1 }}</span>
                                <span>
                                    <span class="block text-sm font-bold">{{ s[0] }}</span>
                                    <span class="block text-xs leading-5 text-slate-500">{{ s[1] }}</span>
                                </span>
                            </li>
                        </ol>
                    </div>
                </div>
            </section>

            <!-- RIGHT: sign-up panel -->
            <section class="grid place-items-center rounded-[2rem] bg-panel px-5 py-10 shadow-sm sm:px-10">
                <form class="w-full max-w-sm space-y-5" novalidate @submit.prevent="submit">
                    <div class="text-center">
                        <h1 class="font-head text-4xl font-extrabold tracking-tight">Create account</h1>
                        <p class="mt-2 text-muted">Upload an image and get the text back quickly.</p>
                    </div>

                    <div v-for="fld in FIELDS" :key="fld.key" class="space-y-2">
                        <label :class="fieldLabel" :for="fld.key">{{ fld.text }}</label>
                        <div class="relative">
                            <input :id="fld.key" v-model="f[fld.key]"
                                   :type="fld.type === 'password' && show ? 'text' : fld.type"
                                   :autocomplete="fld.auto"
                                   :class="[field, fld.key === 'password' && 'pr-20']" />
                            <button v-if="fld.key === 'password'" type="button"
                                    class="absolute inset-y-1.5 right-1.5 rounded-full px-4 text-xs font-semibold text-muted transition hover:bg-accent-soft hover:text-link"
                                    @click="show = !show">
                                {{ show ? 'Hide' : 'Show' }}
                            </button>
                        </div>
                    </div>

                    <p v-if="error" role="alert"
                       class="rounded-2xl border border-bad/30 bg-bad-soft px-4 py-3 text-sm text-bad">{{ error }}</p>

                    <button type="submit" :disabled="busy"
                            class="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 font-bold text-accent-on shadow-lg shadow-accent/30 transition hover:-translate-y-0.5 hover:opacity-95 active:translate-y-0 disabled:translate-y-0 disabled:opacity-60">
                        <Spinner v-if="busy" /> Create account
                    </button>

                    <div class="flex items-center gap-3 text-xs text-muted" aria-hidden="true">
                        <span class="h-px flex-1 bg-line" />Already registered?<span class="h-px flex-1 bg-line" />
                    </div>

                    <RouterLink to="/sign-in"
                                class="block w-full rounded-full border-2 border-accent px-5 py-3 text-center text-sm font-bold text-accent transition hover:bg-accent-soft">
                        Sign in
                    </RouterLink>
                </form>
            </section>
        </main>
    </div>
</template>