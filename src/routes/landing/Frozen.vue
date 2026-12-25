<script setup>
import { computed, ref } from 'vue';
import { Minus, Plus } from '@lucide/vue';
import Kemasan from './Kemasan.vue';
import Button from '../../lib/components/Button.vue';
import { t, tm } from '../../lib/i18n/index.js';
import { formatRupiah } from '../../lib/utils/format.js';

const kinds = computed(() => tm('site.frozen.kinds'));
const sel = ref(1);
const kg = ref(2);
const price = [85000, 95000, 90000];
const total = computed(() => {
	const base = price[sel.value] * kg.value;
	return kg.value >= 5 ? Math.round(base * 0.92) : base;
});
const pieces = computed(() => Math.round(kg.value * [26, 22, 24][sel.value]));
</script>

<template>
	<section id="beku" class="border-b-2 border-ink" aria-labelledby="beku-title">
		<div class="cols-12 mx-auto max-w-[1200px] px-3 py-12 sm:px-4 md:py-16">
			<div class="relative grid grid-cols-1 gap-6 md:grid-cols-12">
				<div class="md:col-span-5">
					<p class="cat-label text-muted">{{ t('site.frozen.page') }}</p>
					<h2 id="beku-title" class="mt-2 text-4xl leading-[0.98] sm:text-5xl">{{ t('site.frozen.title1') }} <em class="text-primary">{{ t('site.frozen.title2') }}</em></h2>
					<p class="mt-4 max-w-[40ch]">{{ t('site.frozen.lead') }}</p>
					<figure class="frame frame-hard m-0 mt-6 overflow-hidden">
						<div class="aspect-[3/2]"><Kemasan role="img" :aria-label="t('site.frozen.alt')" /></div>
						<figcaption class="border-t-2 border-ink px-3 py-2 text-xs"><b class="cat-label">{{ t('site.frozen.fig') }}</b> {{ t('site.frozen.cap') }}</figcaption>
					</figure>
				</div>
				<div class="md:col-span-7 md:pt-10">
					<div class="frame frame-hard bg-accent p-4 text-accent-fg sm:p-6">
						<p class="cat-label">{{ t('site.frozen.calc') }}</p>
						<div role="radiogroup" :aria-label="t('site.frozen.kindLabel')" class="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
							<button
								v-for="(k, i) in kinds"
								:key="k.code"
								type="button"
								role="radio"
								:aria-checked="sel === i"
								:class="['sticker rounded-lg p-3 text-left', sel === i ? 'bg-ink text-page' : 'bg-surface text-fg']"
								@click="sel = i"
							>
								<span class="cat-label block opacity-80">{{ k.code }}</span>
								<span class="block text-lg font-extrabold">{{ k.name }}</span>
								<span class="tnum block text-sm">{{ k.price }}</span>
							</button>
						</div>
						<div class="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
							<div class="flex items-center gap-2">
								<button type="button" class="sticker grid size-11 place-items-center rounded-lg bg-surface text-fg" :aria-label="t('site.frozen.less')" :disabled="kg <= 1" @click="kg--"><Minus class="size-5" aria-hidden="true" /></button>
								<output class="tnum w-20 text-center font-display text-4xl" aria-live="polite">{{ t('common.kg', { n: kg }) }}</output>
								<button type="button" class="sticker grid size-11 place-items-center rounded-lg bg-surface text-fg" :aria-label="t('site.frozen.more')" :disabled="kg >= 30" @click="kg++"><Plus class="size-5" aria-hidden="true" /></button>
							</div>
							<p class="tnum text-sm font-bold">{{ t('site.frozen.pieces', { n: pieces }) }}</p>
						</div>
						<p class="mt-5 border-t-2 border-dashed border-current pt-4">
							<span class="cat-label">{{ t('site.frozen.total') }}</span><br />
							<span class="tnum font-display text-5xl">{{ formatRupiah(total) }}</span>
						</p>
						<p class="mt-1 text-sm font-bold">{{ kg >= 5 ? t('site.frozen.reseller') : t('site.frozen.hint') }}</p>
						<Button href="#pesan" variant="secondary" size="lg" class="mt-4">{{ t('site.frozen.cta') }}</Button>
					</div>
					<ul class="mt-5 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
						<li v-for="n in tm('site.frozen.facts')" :key="n" class="border-l-4 border-ink pl-3">{{ n }}</li>
					</ul>
				</div>
			</div>
		</div>
	</section>
</template>
