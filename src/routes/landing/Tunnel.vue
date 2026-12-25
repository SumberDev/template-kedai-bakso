<script setup>
import { computed, ref } from 'vue';
import Photo from '../../lib/components/Photo.vue';
import Gerobak from './Gerobak.vue';
import Cobek from './Cobek.vue';
import Pentol from './Pentol.vue';
import Kemasan from './Kemasan.vue';
import { useScrub } from '../../lib/utils/scrub.js';
import { t, tm } from '../../lib/i18n/index.js';

const root = ref(null);
/** Bingkai di luar jangkauan disembunyikan (tidak dirender, tidak terbaca QA/pembaca layar). */
function syncFrames(p) {
	root.value?.querySelectorAll('.tframe').forEach((el, i) => {
		const d = i - p * 5;
		el.style.visibility = d < -0.55 || d > 1.7 ? 'hidden' : 'visible';
	});
}
const { reduced } = useScrub(root, { onProgress: syncFrames });
const frames = computed(() => tm('site.gallery.frames'));
const kinds = [
	{ type: 'photo', n: '07', ratio: '4/3' },
	{ type: 'art', art: Gerobak },
	{ type: 'art', art: Pentol },
	{ type: 'art', art: Kemasan },
	{ type: 'art', art: Cobek },
	{ type: 'photo', n: '10', ratio: '4/5' }
];
</script>

<template>
	<section id="galeri" class="border-b-2 border-ink" aria-labelledby="gal-title">
		<div v-if="reduced" class="mx-auto max-w-[1200px] px-3 pt-12 sm:px-4 md:pt-16">
			<p class="cat-label text-muted">{{ t('site.gallery.page') }}</p>
			<h2 id="gal-title" class="mt-2 max-w-[16ch] text-4xl leading-[0.98] sm:text-5xl">{{ t('site.gallery.title1') }} <em class="text-primary">{{ t('site.gallery.title2') }}</em></h2>
		</div>

		<div v-if="reduced" class="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 px-3 py-10 sm:grid-cols-2 sm:px-4 lg:grid-cols-3">
			<figure v-for="(f, i) in frames" :key="f.title" class="frame frame-hard m-0 overflow-hidden">
				<div class="aspect-[4/3]">
					<Photo v-if="kinds[i].type === 'photo'" :n="kinds[i].n" :alt="f.alt" sizes="(min-width: 1024px) 30vw, 90vw" />
					<component :is="kinds[i].art" v-else />
				</div>
				<figcaption class="border-t-2 border-ink p-3 text-sm"><b class="cat-label">{{ f.no }}</b><br /><span class="font-display text-xl">{{ f.title }}</span><br />{{ f.text }}</figcaption>
			</figure>
		</div>

		<div v-else ref="root" class="tunnel relative h-[420vh]" style="--p: 0; --n: 5">
			<div class="tunnel-stage sticky top-16 h-[calc(100dvh-4rem)] overflow-hidden" style="perspective: 900px; perspective-origin: 50% 58%">
				<div class="absolute top-0 left-0 z-10 w-full px-3 pt-5 sm:px-4 md:pt-8">
					<div class="mx-auto max-w-[1200px]">
						<p class="cat-label text-muted">{{ t('site.gallery.page') }}</p>
						<h2 id="gal-title" class="mt-1 max-w-[18ch] text-3xl leading-[0.98] sm:text-4xl md:text-5xl">{{ t('site.gallery.title1') }} <em class="text-primary">{{ t('site.gallery.title2') }}</em></h2>
						<p class="cat-label mt-2 text-muted">{{ t('site.gallery.hint') }}</p>
					</div>
				</div>
				<div class="absolute inset-0 [transform-style:preserve-3d]">
					<figure
						v-for="(f, i) in frames"
						:key="f.title"
						class="tframe frame frame-hard absolute top-[48%] left-1/2 md:top-[60%] m-0 w-[min(80vw,38rem)] overflow-hidden"
						:style="{ '--i': i, '--side': i % 2 ? 1 : -1 }"
					>
						<div :class="kinds[i].ratio === '4/5' ? 'aspect-[4/4]' : 'aspect-[3/2]'">
							<Photo v-if="kinds[i].type === 'photo'" :n="kinds[i].n" :alt="f.alt" sizes="(min-width: 768px) 30rem, 78vw" />
							<component :is="kinds[i].art" v-else />
						</div>
						<figcaption class="border-t-2 border-ink bg-surface p-3 text-sm"><b class="cat-label">{{ f.no }}</b> <span class="font-display text-xl">{{ f.title }}</span><br />{{ f.text }}</figcaption>
					</figure>
				</div>
			</div>
		</div>
	</section>
</template>

<style scoped>
.tframe {
	--d: calc(var(--i) - var(--p) * var(--n));
	transform: translate3d(calc(-50% + var(--side) * min(12vw, 14rem)), -50%, calc(var(--d) * -620px));
	opacity: clamp(0, calc(3 - max(var(--d) * -6, var(--d) * 1.6)), 1);
	pointer-events: none;
	will-change: transform, opacity;
}
@media (max-width: 767px) {
	.tframe {
		transform: translate3d(calc(-50% + var(--side) * 5vw), -50%, calc(var(--d) * -620px));
	}
}

.tunnel-stage {
	background: repeating-conic-gradient(from 0deg at 50% 58%, var(--grid) 0 0.6deg, transparent 0.6deg 10deg);
}
</style>
