<script setup>
const year = new Date().getFullYear();
</script>

<template>
    <footer class="border-t border-line bg-panel">
        <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
            <!-- Left -->
            <div class="text-center text-sm text-muted sm:text-left">
                <p>© {{ year }} Khmer OCR</p>
                <p class="mt-1 text-xs opacity-70">
                    The first request after a pause can take longer while the models load.
                </p>
            </div>

            <!-- Right links -->
            <div class="flex flex-wrap items-center justify-center gap-4 text-sm">
                <RouterLink
                    to="/sign-in"
                    class="text-muted transition hover:text-ink"
                >
                    Sign in
                </RouterLink>
                <RouterLink
                    to="/sign-up"
                    class="text-muted transition hover:text-ink"
                >
                    Create account
                </RouterLink>
                <a
                    href="#start"
                    class="text-muted transition hover:text-ink"
                >
                    API
                </a>
            </div>
        </div>
    </footer>
</template>