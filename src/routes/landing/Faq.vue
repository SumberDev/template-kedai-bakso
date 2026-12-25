<script setup>
import { computed } from 'vue';
import { ChevronDown } from '@lucide/vue';
import { t, tm } from '../../lib/i18n/index.js';

const items = computed(() => tm('site.faq.items'));
</script>

<template>
	<section id="tanya" class="border-b-2 border-ink" aria-labelledby="faq-title">
		<div class="cols-12 mx-auto max-w-[1200px] px-3 py-12 sm:px-4 md:py-16">
			<div class="relative grid grid-cols-1 gap-6 md:grid-cols-12">
				<div class="md:col-span-5">
					<p class="cat-label text-muted">{{ t('site.faq.page') }}</p>
					<h2 id="faq-title" class="mt-2 text-4xl leading-[0.98] lg:text-5xl">{{ t('site.faq.title') }}</h2>
				</div>
				<div class="md:col-span-7">
					<details v-for="(q, i) in items" :key="q.q" class="group border-t-2 border-ink last:border-b-2">
						<summary class="flex min-h-14 cursor-pointer items-start gap-3 py-3 pr-1">
							<sup class="tnum mt-1 grid size-6 shrink-0 place-items-center rounded-full border-2 border-ink bg-accent text-[0.7rem] font-extrabold text-accent-fg">{{ i + 1 }}</sup>
							<span class="flex-1 text-lg font-extrabold">{{ q.q }}</span>
							<ChevronDown class="mt-1 size-5 shrink-0 transition group-open:rotate-180" aria-hidden="true" />
						</summary>
						<p class="max-w-[60ch] pb-4 pl-9 text-muted">{{ q.a }}</p>
					</details>
				</div>
			</div>
		</div>
	</section>
</template>
