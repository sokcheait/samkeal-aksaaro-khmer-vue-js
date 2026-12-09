<script setup>
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Logo from '../components/Logo.vue';
import Spinner from '../components/Spinner.vue';
import { useAuthStore } from '../stores/auth';

const auth = useAuthStore();
const router = useRouter();
const route = useRoute();
const email = ref('');
const password = ref('');
const remember = ref(false);
const show = ref(false);
const busy = ref(false);
const error = ref('');

async function submit() {
    if (busy.value)
        return;
    if (!email.value.trim() || !password.value) {
        error.value = 'Enter your email and password.';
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
        error.value = err instanceof Error ? err.message : 'Login failed.';
        password.value = '';
    }
    finally {
        busy.value = false;
    }
}
</script>

<template>
    <div class="min-h-dvh bg-slate-50 text-slate-900">
        <!-- Header -->
        <header class="border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
            <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
                <RouterLink to="/" class="flex items-center gap-3">
                    <Logo />
                    <span class="font-head text-lg font-bold tracking-tight">Khmer OCR</span>
                </RouterLink>

                <div class="flex items-center gap-2">
                    <span class="hidden text-sm text-slate-500 sm:inline">New here?</span>
                    <RouterLink to="/sign-up"
                                class="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800">
                        Create account
                    </RouterLink>
                </div>
            </div>
        </header>

        <main class="mx-auto grid min-h-[calc(100dvh-65px)] max-w-6xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-16">
            <!-- Left: visual (desktop) -->
            <section class="hidden lg:block">
                <div class="relative">
                    <div class="absolute -inset-6 rounded-3xl bg-gradient-to-br from-orange-100 via-amber-50 to-teal-100 opacity-70 blur-2xl" />
                    <div class="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl shadow-slate-200/50">
                        <div class="border-b border-slate-100 bg-slate-50/80 px-5 py-3.5">
                            <div class="flex items-center gap-2">
                                <span class="size-2.5 rounded-full bg-rose-400" />
                                <span class="size-2.5 rounded-full bg-amber-400" />
                                <span class="size-2.5 rounded-full bg-emerald-400" />
                                <span class="ml-3 text-xs font-medium text-slate-400">Document preview</span>
                            </div>
                        </div>

                        <div class="p-6">
                            <p class="font-moul text-4xl leading-tight text-slate-900" lang="km">អក្សរ<br />ខ្មែរ</p>
                            <p class="mt-3 text-slate-500">Photograph a document. Get the text back, line by line.</p>

                            <div class="relative mt-6 overflow-hidden rounded-xl bg-gradient-to-br from-slate-100 to-slate-50 p-5">
                                <div class="space-y-3">
                                    <div class="h-3 w-24 rounded bg-slate-300/80" />
                                    <div class="h-3 w-40 rounded bg-slate-300/80" />
                                    <div class="h-3 w-32 rounded bg-slate-300/80" />
                                    <div class="h-3 w-28 rounded bg-slate-300/60" />
                                </div>
                                <span class="absolute left-4 top-4 h-5 w-28 animate-pulse rounded border-2 border-orange-400/80 bg-orange-400/10" />
                                <span class="absolute left-4 top-12 h-5 w-44 animate-pulse rounded border-2 border-teal-500/80 bg-teal-500/10 [animation-delay:300ms]" />
                                <span class="absolute left-4 top-20 h-5 w-36 animate-pulse rounded border-2 border-orange-400/80 bg-orange-400/10 [animation-delay:600ms]" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Right: form -->
            <section class="mx-auto w-full max-w-md">
                <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                    <div class="mb-8 text-center">
                        <h1 class="font-head text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Welcome back
                        </h1>
                        <p class="mt-2 text-slate-500">Sign in to scan documents</p>
                    </div>

                    <form class="space-y-5" novalidate @submit.prevent="submit">
                        <!-- Email -->
                        <div class="space-y-1.5">
                            <label for="email" class="block text-sm font-medium text-slate-700">Email</label>
                            <input id="email"
                                   v-model="email"
                                   type="email"
                                   autocomplete="email"
                                   autofocus
                                   placeholder="you@example.com"
                                   class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-slate-100" />
                        </div>

                        <!-- Password -->
                        <div class="space-y-1.5">
                            <label for="password" class="block text-sm font-medium text-slate-700">Password</label>
                            <div class="relative">
                                <input id="password"
                                       v-model="password"
                                       :type="show ? 'text' : 'password'"
                                       autocomplete="current-password"
                                       placeholder="••••••••"
                                       class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-16 text-sm transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-slate-100" />
                                <button type="button"
                                        class="absolute inset-y-0 right-0 flex items-center px-4 text-xs font-medium text-slate-500 transition hover:text-slate-800"
                                        @click="show = !show">
                                    {{ show ? 'Hide' : 'Show' }}
                                </button>
                            </div>
                        </div>

                        <!-- Remember me -->
                        <label class="flex cursor-pointer items-center gap-2.5 text-sm text-slate-600">
                            <input v-model="remember"
                                   type="checkbox"
                                   class="size-4 rounded border-slate-300 text-slate-900 focus:ring-slate-400" />
                            Stay signed in
                        </label>

                        <!-- Error -->
                        <p v-if="error"
                           role="alert"
                           class="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                            {{ error }}
                        </p>

                        <!-- Submit -->
                        <button type="submit"
                                :disabled="busy"
                                class="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-slate-800 disabled:opacity-60">
                            <Spinner v-if="busy" />
                            Sign in
                        </button>
                    </form>

                    <div class="mt-6 flex items-center gap-3 text-xs text-slate-400">
                        <span class="h-px flex-1 bg-slate-200" />
                        No account?
                        <span class="h-px flex-1 bg-slate-200" />
                    </div>

                    <RouterLink to="/sign-up"
                                class="mt-4 block w-full rounded-xl border border-slate-200 bg-white py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
                        Create an account
                    </RouterLink>
                </div>
            </section>
        </main>
    </div>
</template>