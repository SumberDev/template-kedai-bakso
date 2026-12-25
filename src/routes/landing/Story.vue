<script setup>
import Photo from '../../lib/components/Photo.vue';
import { t } from '../../lib/i18n/index.js';
</script>

<template>
	<section id="cerita" class="border-b-2 border-ink" aria-labelledby="story-title">
		<div class="cols-12 mx-auto max-w-[1200px] px-3 py-12 sm:px-4 md:py-20">
			<div class="relative grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-6">
				<div class="md:col-span-3">
					<p class="cat-label text-muted">{{ t('site.story.page') }}</p>
					<h2 id="story-title" class="mt-2 text-4xl leading-none">{{ t('site.story.title') }}</h2>
					<dl class="mt-6 text-sm">
						<div v-for="k in ['a', 'b', 'c']" :key="k" class="border-t-2 border-ink py-2">
							<dt class="cat-label text-muted">{{ t(`site.story.k${k}`) }}</dt>
							<dd class="tnum font-bold">{{ t(`site.story.v${k}`) }}</dd>
						</div>
					</dl>
				</div>
				<div class="md:col-span-5">
					<p class="drop-cap oldstyle max-w-[46ch] text-lg leading-relaxed">{{ t('site.story.p1') }}</p>
					<p class="oldstyle mt-4 max-w-[46ch] text-lg leading-relaxed">{{ t('site.story.p2') }}</p>
					<blockquote class="mt-8 border-l-4 border-accent pl-4 font-display text-3xl leading-tight italic sm:text-4xl">
						{{ t('site.story.quote') }}
						<footer class="mt-2 font-sans text-sm text-muted not-italic">{{ t('site.story.by') }}</footer>
					</blockquote>
				</div>
				<figure class="frame frame-hard m-0 self-start overflow-hidden md:col-span-4">
					<div class="aspect-[4/3]"><Photo n="07" :alt="t('site.story.alt')" sizes="(min-width: 768px) 33vw, 92vw" /></div>
					<figcaption class="border-t-2 border-ink px-3 py-2 text-xs"><b class="cat-label">{{ t('site.story.fig') }}</b> {{ t('site.story.cap') }}</figcaption>
				</figure>
			</div>
		</div>
	</section>
</template>
