<script setup>
import Mark from './Mark.vue';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';
</script>

<template>
	<footer class="bg-side text-side-fg">
		<div class="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-3 py-10 sm:px-4 md:grid-cols-12">
			<div class="md:col-span-5">
				<p class="flex items-center gap-2 font-display text-3xl"><Mark />{{ t('brand.name') }}</p>
				<p class="mt-3 max-w-[34ch] text-side-dim">{{ t('brand.tagline') }}</p>
			</div>
			<div class="text-sm md:col-span-4">
				<p class="cat-label text-side-dim">{{ t('site.footer.visit') }}</p>
				<p class="mt-2">{{ t('site.visit.address') }}</p>
				<p class="tnum">{{ t('site.visit.phone') }}</p>
				<p class="mt-2 text-side-dim">{{ t('site.footer.hours') }}</p>
			</div>
			<div class="text-sm md:col-span-3">
				<p class="cat-label text-side-dim">{{ t('site.footer.social') }}</p>
				<p class="mt-2">{{ t('site.footer.ig') }}</p>
				<p>{{ t('site.footer.wa') }}</p>
				<a :href="link('/login')" class="mt-3 inline-block py-2 font-bold underline decoration-dotted underline-offset-4">{{ t('site.nav.login') }}</a>
			</div>
		</div>
		<div class="border-t border-side-line px-3 py-4 text-center text-xs text-side-dim">
			<span>{{ t('site.footer.copy') }}</span>
			<a href="https://sumberdev.com" rel="noopener" class="ml-2 py-2 underline underline-offset-4">{{ t('site.footer.credit') }}</a>
		</div>
	</footer>
</template>
