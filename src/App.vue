<script setup>
/** Akar aplikasi: memilih layout dari meta.layout rute (auth / dashboard / tanpa layout), memasang Toaster, dan meta description. */
import { computed, watchEffect } from 'vue';
import { RouterView, useRoute, useRouter } from 'vue-router';
import Toaster from './lib/components/Toaster.vue';
import AuthLayout from './routes/auth/AuthLayout.vue';
import AppShell from './lib/layout/AppShell.vue';
import { t } from './lib/i18n/index.js';

const route = useRoute();
const router = useRouter();
/** Sebelum navigasi awal selesai (chunk rute lazy masih diunduh), layout ditebak dari URL supaya sidebar dan navbar langsung tampil. */
const layout = computed(() => (route.matched.length ? route.meta.layout : router.resolve(router.options.history.location).meta.layout));

watchEffect(() => {
	document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));
});
</script>

<template>
	<AuthLayout v-if="layout === 'auth'">
		<RouterView />
	</AuthLayout>
	<AppShell v-else-if="layout === 'dashboard'">
		<RouterView />
	</AppShell>
	<RouterView v-else />
	<Toaster />
</template>
