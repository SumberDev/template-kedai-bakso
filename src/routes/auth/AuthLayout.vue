<script setup>
/**
 * Halaman auth: form di satu sisi, sisi lain pratinjau hidup antrean dapur (potongan tampilan dashboard asli yang bergulir pelan).
 * Dipakai otomatis untuk rute dengan meta.layout = 'auth'.
 */
import { computed } from 'vue';
import Logo from '../../lib/layout/Logo.vue';
import ThemeToggle from '../../lib/layout/ThemeToggle.vue';
import LangToggle from '../../lib/layout/LangToggle.vue';
import Badge from '../../lib/components/Badge.vue';
import { STATUS_TONE } from '../../lib/config/status.js';
import { makeOrders } from '../../lib/data/dummy.js';
import { formatRupiah } from '../../lib/utils/format.js';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

const rows = makeOrders(64).slice(0, 10);
const loop = computed(() => [...rows, ...rows]);
</script>

<template>
	<div class="grid min-h-dvh lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
		<div class="flex flex-col px-4 py-5 sm:px-8">
			<div class="flex items-center justify-between gap-3">
				<Logo />
				<div class="flex items-center gap-0.5">
					<LangToggle />
					<ThemeToggle />
				</div>
			</div>
			<main id="main" class="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
				<slot />
			</main>
			<p class="text-center text-xs text-muted">{{ t('auth.demoNote') }} <a :href="link('/')" class="inline-flex min-h-8 items-center font-bold underline underline-offset-4">{{ t('auth.backToSite') }}</a></p>
		</div>

		<aside class="relative hidden overflow-hidden border-l-2 border-ink bg-side p-8 text-side-fg lg:flex lg:flex-col lg:justify-center" aria-hidden="true">
			<p class="cat-label text-side-dim">{{ t('auth.preview.label') }}</p>
			<div class="mt-3 overflow-hidden rounded-[10px] border-2 border-side-fg bg-page text-fg" style="box-shadow: 6px 6px 0 0 var(--accent)">
				<div class="flex items-center justify-between border-b-2 border-ink bg-surface-2 px-4 py-2.5">
					<span class="font-display text-xl">{{ t('auth.preview.title') }}</span>
					<span class="cat-label flex items-center gap-1.5 text-muted"><span class="size-2 rounded-full bg-ok" style="animation: blink-dot 1.6s infinite"></span>{{ t('auth.preview.live') }}</span>
				</div>
				<div class="h-[26rem] overflow-hidden" style="mask-image: linear-gradient(transparent, #000 8%, #000 92%, transparent)">
					<ul class="px-4" style="animation: belt 36s linear infinite">
						<li v-for="(r, i) in loop" :key="i" class="grid grid-cols-[3.5rem_1fr_auto] items-center gap-3 border-b border-line py-3">
							<span class="cat-label whitespace-nowrap text-muted">{{ r.id }}</span>
							<span class="min-w-0"><span class="block truncate text-sm font-bold">{{ r.items }}</span><span class="tnum text-xs text-muted">{{ r.table }} / {{ formatRupiah(r.total) }}</span></span>
							<Badge :tone="STATUS_TONE[r.status]">{{ t(`status.${r.status}`) }}</Badge>
						</li>
					</ul>
				</div>
			</div>
		</aside>
	</div>
</template>
