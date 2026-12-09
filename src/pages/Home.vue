<script setup>
import { onMounted, ref } from 'vue';
import Logo from '../components/Logo.vue';
import LanguageSwitcher from '../components/LanguageSwitcher.vue';
import LanguageSelect from '../components/LanguageSelect.vue';
import StylePicker from '../components/StylePicker.vue';
import Footer from '../components/Footer.vue';
import CodeTyping from '../components/code/CodeTyping.vue';
import { CURL_CODE } from '../components/code/codeSamples.js';
import { API } from '../services/http';
import { TOOLS } from '../config/nav';
import { t, locale } from '../i18n';

const SHOWN = API || window.location.origin;
const CURL = `curl -X POST ${SHOWN}/api/id-card-ocr \\
    -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \\
    -F "image=@id-card.jpg"`;

const NAV = [['top', 'nav.home'], ['tools', 'nav.documents'], ['start', 'nav.api']];
const STEPS = [1, 2, 3];   // keys: register.step{n}.title / .text
const ENDPOINTS = [
    ['POST', '/api/id-card-ocr', 'home.ep.id'],
    ['POST', '/api/passport-ocr', 'home.ep.passport'],
    ['POST', '/api/face-compare', 'home.ep.face'],
    ['GET', '/api/health', 'home.ep.health'],
];

const status = ref('checking');
const copied = ref(false);
const active = ref('top');
const flash = ref('');

// tool name for the current language (config/nav has both)
const toolName = (tool) => (locale.value === 'km' ? tool.km : tool.en);
// optional: add `descKm` to each tool in config/nav to translate the description too
const toolDesc = (tool) => (locale.value === 'km' && tool.descKm ? tool.descKm : tool.desc);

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
        const r = await fetch(`${API}/api/health`, { headers: { Accept: 'application/json' } });
        status.value =
            r.ok && (r.headers.get('content-type') ?? '').includes('application/json') ? 'ok' : 'down';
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
        <header class="sticky top-0 z-50 px-3 pt-3 sm:px-5">
            <div class="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border border-line bg-panel/85 px-4 py-2.5 shadow-sm backdrop-blur-xl">
                <div class="flex items-center gap-3">
                    <Logo />
                    <span class="font-head text-lg font-bold tracking-tight">Khmer OCR</span>
                </div>

                <nav class="hidden items-center gap-1 rounded-full bg-page p-1 md:flex">
                    <a v-for="n in NAV" :key="n[0]" :href="`#${n[0]}`"
                       class="rounded-full px-4 py-1.5 text-sm font-medium transition"
                       :class="active === n[0] ? 'bg-accent text-accent-on shadow-sm' : 'text-muted hover:text-ink'"
                       @click.prevent="go(n[0])">
                        {{ t(n[1]) }}
                    </a>
                </nav>

                <div class="flex items-center gap-2 sm:gap-3">
                    <LanguageSelect compact />
                    <StylePicker />
                    <RouterLink to="/sign-in"
                                class="rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-accent-on transition hover:opacity-90">
                        {{ t('nav.signin') }}
                    </RouterLink>
                </div>
            </div>
        </header>

        <main class="mx-auto max-w-6xl px-3 py-6 sm:px-5 sm:py-8">
            <!-- HERO -->
            <section id="top" class="relative mb-10 scroll-mt-24 overflow-hidden rounded-[2rem] bg-accent p-6 text-accent-on sm:p-10 lg:p-12">
                <div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/25" />
                <span aria-hidden="true" class="absolute -right-24 -top-24 size-96 animate-pulse rounded-full bg-white/10 blur-2xl" />
                <span aria-hidden="true" class="absolute -bottom-32 -left-20 size-[28rem] rounded-full bg-black/15 blur-3xl" />

                <div class="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
                    <div>
                        <div class="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-medium ring-1 ring-white/30 backdrop-blur">
                            <span class="size-2 rounded-full"
                                  :class="{ 'bg-white/60': status === 'checking', 'bg-emerald-300': status === 'ok', 'bg-rose-300': status === 'down' }" />
                            {{ t(`home.status.${status}`) }}
                        </div>

                        <h1 class="font-moul text-[clamp(2.5rem,6vw,4rem)] leading-[1.4] tracking-tight drop-shadow-sm" lang="km">
                            អក្សរខ្មែរ
                        </h1>

                        <p class="mt-4 max-w-md text-lg leading-relaxed text-accent-on/85">{{ t('home.lead') }}</p>

                        <div class="mt-8 flex flex-wrap items-center gap-3">
                            <RouterLink to="/sign-up"
                                        class="inline-flex items-center gap-2 rounded-full bg-panel px-6 py-3 text-sm font-bold text-ink shadow-xl transition hover:-translate-y-0.5">
                                {{ t('home.cta') }}
                                <svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                    <path d="M5 12h14M13 6l6 6-6 6" />
                                </svg>
                            </RouterLink>
                            <RouterLink to="/sign-in"
                                        class="inline-flex items-center rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:bg-white/15">
                                {{ t('nav.signin') }}
                            </RouterLink>
                        </div>

                        <div class="mt-6 flex flex-wrap gap-2">
                            <RouterLink v-for="tool in TOOLS" :key="tool.to"
                                        :to="{ path: '/sign-in', query: { next: tool.to } }"
                                        class="rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-medium ring-1 ring-white/25 transition hover:bg-white/25">
                                {{ toolName(tool) }}
                            </RouterLink>
                        </div>
                    </div>

                    <!-- Code typing + live result -->
                    <div class="overflow-hidden rounded-3xl bg-panel text-ink shadow-2xl ring-1 ring-white/20">
                        <div class="flex items-center gap-2 border-b border-line px-5 py-3">
                            <span class="size-2.5 rounded-full bg-rose-400" />
                            <span class="size-2.5 rounded-full bg-amber-400" />
                            <span class="size-2.5 rounded-full bg-emerald-400" />
                            <span class="ml-3 text-xs font-medium text-muted">POST /api/id-card-ocr</span>
                        </div>
                        <div class="p-5">
                            <CodeTyping :lines="CURL_CODE" v-slot="{ done, finished }">
                                <div class="mt-4 rounded-xl bg-accent-soft p-4">
                                    <div class="mb-3 flex items-center justify-between">
                                        <span class="text-xs font-semibold uppercase tracking-widest text-muted">{{ t('home.result') }}</span>
                                        <span class="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-on transition-all duration-500"
                                              :class="[done >= 9 ? 'scale-100 opacity-100' : 'scale-90 opacity-0', finished && 'animate-pulse']">
                                            {{ t('home.ready') }}
                                        </span>
                                    </div>
                                    <dl class="space-y-2 text-sm">
                                        <div class="flex justify-between rounded-lg bg-panel px-3 py-2 transition-all duration-500"
                                             :class="done >= 6 ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'">
                                            <dt class="text-muted">{{ t('field.name') }}</dt>
                                            <dd class="font-khmer font-semibold" lang="km">សុខ ដារ៉ា</dd>
                                        </div>
                                        <div class="flex justify-between rounded-lg bg-panel px-3 py-2 transition-all duration-500"
                                             :class="done >= 7 ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'">
                                            <dt class="text-muted">{{ t('home.field.id') }}</dt>
                                            <dd class="font-mono font-semibold">010123456</dd>
                                        </div>
                                        <div class="flex justify-between rounded-lg bg-panel px-3 py-2 transition-all duration-500"
                                             :class="done >= 8 ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'">
                                            <dt class="text-muted">{{ t('home.field.conf') }}</dt>
                                            <dd class="font-semibold text-accent">98%</dd>
                                        </div>
                                    </dl>
                                </div>
                            </CodeTyping>
                        </div>
                    </div>
                </div>
            </section>

            <!-- STATS -->
            <section class="mb-10 grid gap-3 sm:grid-cols-3">
                <div class="rounded-2xl border border-line bg-panel p-5">
                    <p class="font-head text-3xl font-extrabold text-accent">{{ TOOLS.length }}</p>
                    <p class="mt-1 text-sm text-muted">{{ t('home.stat.tools') }}</p>
                </div>
                <div class="rounded-2xl border border-line bg-panel p-5">
                    <p class="font-head text-3xl font-extrabold text-accent">{{ ENDPOINTS.length }}</p>
                    <p class="mt-1 text-sm text-muted">{{ t('home.stat.endpoints') }}</p>
                </div>
                <div class="rounded-2xl border border-line bg-panel p-5">
                    <p class="flex items-center gap-2 font-head text-xl font-extrabold">
                        <span class="size-2.5 rounded-full"
                              :class="{ 'bg-muted': status === 'checking', 'bg-ok': status === 'ok', 'bg-bad': status === 'down' }" />
                        {{ t(`home.status.${status}`) }}
                    </p>
                    <p class="mt-1 text-sm text-muted">{{ t('home.stat.server') }}</p>
                </div>
            </section>

            <!-- TOOLS -->
            <section id="tools"
                     class="mb-10 scroll-mt-24 rounded-[2rem] border border-line bg-panel p-6 transition-shadow duration-300 sm:p-8"
                     :class="flash === 'tools' && 'ring-2 ring-accent/30'">
                <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <span class="mb-3 block h-1.5 w-12 rounded-full bg-accent" />
                        <h2 class="font-head text-2xl font-extrabold tracking-tight sm:text-3xl">{{ t('home.tools.title') }}</h2>
                        <p class="mt-1 text-muted">{{ t('home.tools.subtitle') }}</p>
                    </div>
                    <span class="rounded-full bg-accent-soft px-3.5 py-1.5 text-sm font-semibold text-accent">
                        {{ TOOLS.length }} {{ t('home.tools.unit') }}
                    </span>
                </div>

                <div class="grid gap-4 sm:grid-cols-3">
                    <div v-for="(tool, i) in TOOLS" :key="tool.to"
                         class="group relative overflow-hidden rounded-2xl border border-line bg-page p-5 transition hover:-translate-y-1 hover:border-accent hover:shadow-lg">
                        <span aria-hidden="true"
                              class="absolute -right-2 -top-4 font-head text-8xl font-extrabold text-accent/10 transition group-hover:text-accent/20">0{{ i + 1 }}</span>
                        <span class="relative inline-block rounded-full bg-panel px-3 py-1 text-xs font-semibold text-muted ring-1 ring-line">
                            {{ tool.en }}
                        </span>
                        <p class="relative mt-5 font-khmer text-xl font-bold" lang="km">{{ tool.km }}</p>
                        <p class="relative mt-2 text-sm leading-relaxed text-muted">{{ toolDesc(tool) }}</p>
                    </div>
                </div>
            </section>

            <!-- API -->
            <section id="start"
                     class="scroll-mt-24 rounded-[2rem] border border-line bg-panel p-6 transition-shadow duration-300 sm:p-8"
                     :class="flash === 'start' && 'ring-2 ring-accent/30'">
                <div class="mb-8">
                    <span class="mb-3 block h-1.5 w-12 rounded-full bg-accent" />
                    <h2 class="font-head text-2xl font-extrabold tracking-tight sm:text-3xl">{{ t('home.api.title') }}</h2>
                    <p class="mt-1 text-muted">{{ t('home.api.subtitle') }}</p>
                </div>

                <div class="grid gap-6 lg:grid-cols-2">
                    <div class="space-y-1">
                        <div v-for="e in ENDPOINTS" :key="e[1]"
                             class="flex items-center gap-4 rounded-2xl px-3 py-3 transition hover:bg-page">
                            <span class="grid w-14 shrink-0 place-items-center rounded-full py-1.5 font-mono text-[11px] font-bold"
                                  :class="e[0] === 'GET' ? 'bg-ok/15 text-ok ring-1 ring-ok/30' : 'bg-accent-soft text-accent ring-1 ring-accent/30'">
                                {{ e[0] }}
                            </span>
                            <div class="min-w-0 flex-1">
                                <p class="truncate font-mono text-sm font-semibold">{{ e[1] }}</p>
                                <p class="flex items-center gap-1.5 text-xs text-muted">
                                    <span class="size-1.5 rounded-full"
                                          :class="e[0] === 'GET'
                                              ? status === 'ok' ? 'bg-ok' : status === 'down' ? 'bg-bad' : 'bg-muted'
                                              : 'bg-accent'" />
                                    {{ t(e[2]) }}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div class="rounded-2xl border border-line bg-page p-5">
                        <ol class="space-y-3">
                            <li v-for="n in STEPS" :key="n"
                                class="flex items-start gap-3 rounded-xl px-4 py-3 text-sm"
                                :class="n === 2 ? 'bg-accent text-accent-on' : 'bg-panel text-ink shadow-sm'">
                                <span class="grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold"
                                      :class="n === 2 ? 'bg-white/25' : 'bg-accent text-accent-on'">{{ n }}</span>
                                <span>
                                    <span class="block font-semibold">{{ t(`register.step${n}.title`) }}</span>
                                    <span class="mt-0.5 block opacity-80">{{ t(`register.step${n}.text`) }}</span>
                                </span>
                            </li>
                        </ol>

                        <div class="mt-4 overflow-hidden rounded-xl border border-line bg-panel">
                            <div class="flex items-center justify-between border-b border-line bg-page px-3 py-2">
                                <span class="text-xs font-medium text-muted">{{ t('home.curl') }}</span>
                                <button type="button"
                                        class="rounded-full px-3 py-1 text-xs font-semibold transition"
                                        :class="copied ? 'bg-ok/15 text-ok' : 'bg-accent-soft text-accent hover:opacity-80'"
                                        @click="copy">
                                    {{ copied ? t('home.copied') : t('home.copy') }}
                                </button>
                            </div>
                            <pre class="overflow-x-auto p-3 font-code text-[11px] leading-relaxed text-muted">{{ CURL }}</pre>
                        </div>
                    </div>
                </div>
            </section>

            <!-- CTA -->
            <section class="relative mt-10 overflow-hidden rounded-[2rem] bg-accent p-8 text-center text-accent-on sm:p-12">
                <div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/25" />
                <div class="relative">
                    <h2 class="font-head text-2xl font-extrabold tracking-tight sm:text-3xl">{{ t('home.final.title') }}</h2>
                    <p class="mx-auto mt-2 max-w-md text-accent-on/85">{{ t('home.final.text') }}</p>
                    <div class="mt-6 flex flex-wrap justify-center gap-3">
                        <RouterLink to="/sign-up"
                                    class="rounded-full bg-panel px-6 py-3 text-sm font-bold text-ink shadow-xl transition hover:-translate-y-0.5">
                            {{ t('nav.signup') }}
                        </RouterLink>
                        <RouterLink to="/sign-in"
                                    class="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:bg-white/15">
                            {{ t('nav.signin') }}
                        </RouterLink>
                    </div>
                </div>
            </section>
        </main>

        <Footer />
    </div>
</template>