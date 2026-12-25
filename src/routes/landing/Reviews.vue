<script setup>
import { computed } from 'vue';
import { t, tm } from '../../lib/i18n/index.js';

const notes = computed(() => tm('site.reviews.items'));
const looks = [
	'bg-accent text-accent-fg -rotate-1 md:col-span-6',
	'bg-surface text-fg rotate-1 md:col-span-6',
	'bg-ok-soft text-fg rotate-1 md:col-span-6',
	'bg-warn-soft text-fg -rotate-1 md:col-span-6'
];
</script>

<template>
	<section id="ulasan" class="border-b-2 border-ink" aria-labelledby="ulasan-title">
		<div class="cols-12 mx-auto max-w-[1200px] px-3 py-12 sm:px-4 md:py-16">
			<div class="relative">
				<p class="cat-label text-muted">{{ t('site.reviews.page') }}</p>
				<h2 id="ulasan-title" class="mt-2 max-w-[18ch] text-4xl leading-[0.98] sm:text-5xl">{{ t('site.reviews.title1') }} <em class="text-primary">{{ t('site.reviews.title2') }}</em></h2>
				<ul class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-x-5 md:gap-y-8">
					<li v-for="(n, i) in notes" :key="n.who" :class="['frame frame-hard relative p-4 pt-6 sm:p-5 sm:pt-7', looks[i % looks.length]]">
						<span class="absolute -top-3 left-1/2 size-5 -translate-x-1/2 rounded-full border-2 border-ink bg-bad" aria-hidden="true"></span>
						<blockquote class="m-0">
							<p class="hand text-lg leading-snug">{{ n.quote }}</p>
							<footer class="mt-3 text-sm"><b>{{ n.who }}</b><br /><span class="opacity-80">{{ n.meta }}</span></footer>
						</blockquote>
					</li>
				</ul>
			</div>
		</div>
	</section>
</template>
