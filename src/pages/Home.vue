<script setup>
import { onMounted, ref } from 'vue';
import Logo from '../components/Logo.vue';
import LanguageSwitcher from '../components/LanguageSwitcher.vue';
import StylePicker from '../components/StylePicker.vue';
import Footer from '../components/Footer.vue';
import { API } from '../services/http';
import { TOOLS } from '../config/nav';

const SHOWN = API || window.location.origin;
const CURL = `curl -X POST ${SHOWN}/api/id-card-ocr \\
    -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \\
    -F "image=@id-card.jpg"`;

const STEPS = [
    ['Create an account', 'Sign up with your name and email.'],
    ['Sign in', 'The API returns a short-lived access token.'],
    ['Send the image', 'Post the photo with the token in the header.'],
];

const ENDPOINTS = [
    ['POST', '/api/id-card-ocr', 'Read an ID card'],
    ['POST', '/api/passport-ocr', 'Read a passport'],
    ['POST', '/api/face-compare', 'Compare two faces'],
    ['GET', '/api/health', 'Check the server'],
];

const status = ref('checking');
const copied = ref(false);
const year = new Date().getFullYear();
const active = ref('top');
const flash = ref('');

const text = {
    checking: 'Checking the server',
    ok: 'Server is online',
    down: 'Server is not reachable',
};

function go(id) {
    active.value = id;
    if (id === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    flash.value = id;
    setTimeout(() => {
        if (flash.value === id) flash.value = '';
    }, 1400);
}

onMounted(async () => {
    try {
        const r = await fetch(`${API}/api/health`, {
            headers: { Accept: 'application/json' },
        });
        status.value =
            r.ok && (r.headers.get('content-type') ?? '').includes('application/json')
                ? 'ok'
                : 'down';
    } catch {
        status.value = 'down';
    }
});

async function copy() {
    try {
        await navigator.clipboard.writeText(CURL);
        copied.value = true;
        setTimeout(() => (copied.value = false), 1500);
    } catch {
        /* ignore */
    }
}
</script>

<template>
    <div class="min-h-dvh bg-page text-ink">
        <!-- Header -->
        <header class="sticky top-0 z-50 border-b border-line bg-panel/80 backdrop-blur-xl">
            <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
                <!-- Logo -->
                <div class="flex items-center gap-3">
                    <Logo />
                    <span class="font-head text-lg font-bold tracking-tight">Khmer OCR</span>
                </div>

                <!-- Desktop Nav -->
                <nav class="hidden items-center gap-1 md:flex">
                    <a
                        href="#top"
                        class="rounded-lg px-3.5 py-2 text-sm font-medium transition"
                        :class="active === 'top' ? 'bg-accent-soft text-accent' : 'text-muted hover:text-ink'"
                        @click.prevent="go('top')"
                    >
                        Home
                    </a>
                    <a
                        href="#tools"
                        class="rounded-lg px-3.5 py-2 text-sm font-medium transition"
                        :class="active === 'tools' ? 'bg-accent-soft text-accent' : 'text-muted hover:text-ink'"
                        @click.prevent="go('tools')"
                    >
                        Documents
                    </a>
                    <a
                        href="#start"
                        class="rounded-lg px-3.5 py-2 text-sm font-medium transition"
                        :class="active === 'start' ? 'bg-accent-soft text-accent' : 'text-muted hover:text-ink'"
                        @click.prevent="go('start')"
                    >
                        API
                    </a>
                </nav>

                <!-- Right actions -->
                <div class="flex items-center gap-2 sm:gap-3">
                    <LanguageSwitcher compact />
                    <StylePicker />

                    <RouterLink
                        to="/sign-in"
                        class="rounded-lg px-4 py-2 text-sm font-medium text-muted transition hover:bg-accent-soft hover:text-ink"
                    >
                        Sign in
                    </RouterLink>
                    <RouterLink
                        to="/sign-up"
                        class="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-on transition hover:opacity-90"
                    >
                        Create account
                    </RouterLink>
                </div>
            </div>
        </header>

        <main class="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
            <!-- ================= HERO ================= -->
            <section id="top" class="mb-16 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div>
                    <div class="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1.5 text-xs font-medium text-muted">
                        <span
                            class="size-1.5 rounded-full"
                            :class="{
                                'bg-muted': status === 'checking',
                                'bg-ok': status === 'ok',
                                'bg-bad': status === 'down',
                            }"
                        />
                        {{ text[status] }}
                    </div>

                    <h1
                        class="font-moul text-[clamp(2.5rem,6vw,3.75rem)] leading-[1.35] tracking-tight"
                        lang="km"
                    >
                        អក្សរខ្មែរ
                    </h1>

                    <p class="mt-4 max-w-md text-lg leading-relaxed text-muted">
                        Read Khmer ID cards and passports from a photo. Get the text, structured fields, and the exact location of every line.
                    </p>

                    <div class="mt-8 flex flex-wrap items-center gap-3">
                        <RouterLink
                            to="/sign-up"
                            class="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-on shadow-lg shadow-accent/20 transition hover:opacity-90"
                        >
                            Get started free
                            <svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                        </RouterLink>

                        <RouterLink
                            to="/sign-in"
                            class="inline-flex items-center gap-2 rounded-xl border border-line bg-panel px-5 py-3 text-sm font-semibold transition hover:bg-accent-soft"
                        >
                            Sign in
                        </RouterLink>
                    </div>

                    <div class="mt-6 flex flex-wrap gap-2">
                        <RouterLink
                            v-for="t in TOOLS"
                            :key="t.to"
                            :to="{ path: '/sign-in', query: { next: t.to } }"
                            class="rounded-full border border-line bg-panel px-3.5 py-1.5 text-xs font-medium text-muted transition hover:border-accent hover:text-accent"
                        >
                            {{ t.en }}
                        </RouterLink>
                    </div>
                </div>

                <!-- Hero visual -->
                <div class="relative">
                    <div class="absolute -inset-4 rounded-3xl bg-accent-soft opacity-60 blur-2xl" />
                    <div class="relative overflow-hidden rounded-2xl border border-line bg-panel shadow-xl">
                        <div class="border-b border-line bg-page px-5 py-3.5">
                            <div class="flex items-center gap-2">
                                <span class="size-2.5 rounded-full bg-bad" />
                                <span class="size-2.5 rounded-full bg-warn" />
                                <span class="size-2.5 rounded-full bg-ok" />
                                <span class="ml-3 text-xs font-medium text-muted">ID Card Preview</span>
                            </div>
                        </div>

                        <div class="p-5">
                            <div class="relative overflow-hidden rounded-xl bg-page p-5">
                                <div class="space-y-3">
                                    <div class="h-3 w-24 rounded bg-line" />
                                    <div class="h-3 w-40 rounded bg-line" />
                                    <div class="h-3 w-32 rounded bg-line" />
                                    <div class="h-3 w-28 rounded bg-line/70" />
                                </div>

                                <!-- scanning boxes -->
                                <span class="absolute left-4 top-4 h-5 w-28 animate-pulse rounded border-2 border-accent bg-accent/10" />
                                <span class="absolute left-4 top-12 h-5 w-44 animate-pulse rounded border-2 border-accent bg-accent/10 [animation-delay:300ms]" />
                                <span class="absolute left-4 top-20 h-5 w-36 animate-pulse rounded border-2 border-accent bg-accent/10 [animation-delay:600ms]" />
                            </div>

                            <div class="mt-4 flex items-center justify-between">
                                <div class="flex -space-x-2">
                                    <span class="grid size-8 place-items-center rounded-full border-2 border-panel bg-accent-soft text-xs font-bold text-accent">អ</span>
                                    <span class="grid size-8 place-items-center rounded-full border-2 border-panel bg-accent-soft text-xs font-bold text-accent">ក</span>
                                    <span class="grid size-8 place-items-center rounded-full border-2 border-panel bg-accent-soft text-xs font-bold text-accent">ខ</span>
                                </div>
                                <span class="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-on">
                                    OCR ready
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- ================= TOOLS ================= -->
            <section
                id="tools"
                class="mb-16 scroll-mt-20 rounded-2xl border border-line bg-panel p-6 transition-shadow duration-300 sm:p-8"
                :class="flash === 'tools' && 'ring-2 ring-accent/30'"
            >
                <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h2 class="font-head text-2xl font-bold tracking-tight sm:text-3xl">
                            What it reads
                        </h2>
                        <p class="mt-1 text-muted">Supported documents and extraction tools</p>
                    </div>
                    <span class="rounded-full bg-accent-soft px-3.5 py-1.5 text-sm font-medium text-accent">
                        {{ TOOLS.length }} tools
                    </span>
                </div>

                <div class="grid gap-4 sm:grid-cols-3">
                    <div
                        v-for="(t, i) in TOOLS"
                        :key="t.to"
                        class="rounded-xl border border-line bg-page p-5 transition hover:border-accent hover:shadow-sm"
                    >
                        <div class="mb-4 flex items-center justify-between">
                            <span class="rounded-lg bg-panel px-2.5 py-1 text-xs font-semibold text-muted ring-1 ring-line">
                                {{ t.en }}
                            </span>
                            <span class="text-xs font-medium text-muted">0{{ i + 1 }}</span>
                        </div>
                        <p class="font-khmer text-xl font-bold" lang="km">{{ t.km }}</p>
                        <p class="mt-2 text-sm leading-relaxed text-muted">{{ t.desc }}</p>
                    </div>
                </div>
            </section>

            <!-- ================= API ================= -->
            <section
                id="start"
                class="scroll-mt-20 rounded-2xl border border-line bg-panel p-6 transition-shadow duration-300 sm:p-8"
                :class="flash === 'start' && 'ring-2 ring-accent/30'"
            >
                <div class="mb-8">
                    <h2 class="font-head text-2xl font-bold tracking-tight sm:text-3xl">API</h2>
                    <p class="mt-1 text-muted">
                        Simple endpoints. Get a token and start reading documents.
                    </p>
                </div>

                <div class="grid gap-6 lg:grid-cols-2">
                    <!-- Endpoints list -->
                    <div class="space-y-1">
                        <div
                            v-for="e in ENDPOINTS"
                            :key="e[1]"
                            class="flex items-center gap-4 rounded-xl px-3 py-3 transition hover:bg-page"
                        >
                            <span
                                class="grid w-14 shrink-0 place-items-center rounded-lg py-1.5 font-mono text-[11px] font-bold"
                                :class="e[0] === 'GET'
                                    ? 'bg-ok/15 text-ok ring-1 ring-ok/30'
                                    : 'bg-accent-soft text-accent ring-1 ring-accent/30'"
                            >
                                {{ e[0] }}
                            </span>
                            <div class="min-w-0 flex-1">
                                <p class="truncate font-mono text-sm font-semibold">{{ e[1] }}</p>
                                <p class="flex items-center gap-1.5 text-xs text-muted">
                                    <span
                                        class="size-1.5 rounded-full"
                                        :class="e[0] === 'GET'
                                            ? status === 'ok' ? 'bg-ok' : status === 'down' ? 'bg-bad' : 'bg-muted'
                                            : 'bg-accent'"
                                    />
                                    {{ e[2] }}
                                </p>
                            </div>
                        </div>
                    </div>

                    <!-- Steps + cURL -->
                    <div class="rounded-xl border border-line bg-page p-5">
                        <div class="space-y-3">
                            <div
                                v-for="(s, i) in STEPS"
                                :key="s[0]"
                                class="rounded-lg px-4 py-3 text-sm"
                                :class="i === 1 ? 'bg-accent text-accent-on' : 'bg-panel text-ink shadow-sm'"
                            >
                                <span class="font-semibold">{{ i + 1 }}. {{ s[0] }}</span>
                                <p class="mt-0.5 opacity-80">{{ s[1] }}</p>
                            </div>
                        </div>

                        <div class="mt-4 overflow-hidden rounded-lg border border-line bg-panel">
                            <div class="flex items-center justify-between border-b border-line bg-page px-3 py-2">
                                <span class="text-xs font-medium text-muted">cURL example</span>
                                <button
                                    type="button"
                                    class="rounded-md px-2.5 py-1 text-xs font-medium transition"
                                    :class="copied ? 'bg-ok/15 text-ok' : 'bg-accent-soft text-accent hover:opacity-80'"
                                    @click="copy"
                                >
                                    {{ copied ? 'Copied' : 'Copy' }}
                                </button>
                            </div>
                            <pre class="overflow-x-auto p-3 font-code text-[11px] leading-relaxed text-muted">{{ CURL }}</pre>
                        </div>

                        <div class="mt-4 flex gap-2">
                            <RouterLink
                                to="/sign-in"
                                class="flex-1 rounded-lg border border-line bg-panel py-2.5 text-center text-sm font-semibold transition hover:bg-accent-soft"
                            >
                                Sign in
                            </RouterLink>
                            <RouterLink
                                to="/sign-up"
                                class="flex-1 rounded-lg bg-accent py-2.5 text-center text-sm font-semibold text-accent-on transition hover:opacity-90"
                            >
                                Create account
                            </RouterLink>
                        </div>
                    </div>
                </div>
            </section>
        </main>

        <!-- Footer -->
        <Footer />
    </div>
</template>