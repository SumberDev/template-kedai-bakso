<script setup>
/** Tombol ID/EN. data-testid="lang-toggle" WAJIB dipertahankan (dipakai QA). */
import { Languages } from '@lucide/vue';
import { i18n, t } from '../i18n/index.js';
</script>

<template>
	<button
		type="button"
		data-testid="lang-toggle"
		class="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-sm font-extrabold text-fg transition hover:bg-surface-2"
		:aria-label="t('lang.switch')"
		:title="t('lang.switch')"
		@click="i18n.toggle()"
	>
		<Languages class="hidden size-[18px] sm:block" aria-hidden="true" />
		<span>{{ t('lang.short') }}</span>
	</button>
</template>
