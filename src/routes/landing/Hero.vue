<script setup>
import { computed } from 'vue';
import ThreeCanvas from '../../lib/three/ThreeCanvas.vue';
import Button from '../../lib/components/Button.vue';
import { t, tm } from '../../lib/i18n/index.js';

const loadScene = () => import('../../lib/three/scenes/kartu.js');
const card = computed(() => tm('site.hero.card'));
const rows = computed(() => tm('site.hero.spec'));
</script>

<template>
	<section class="relative border-b-2 border-ink" aria-labelledby="hero-title">
		<div class="cols-12 mx-auto max-w-[1200px] px-3 pt-5 pb-10 sm:px-4 md:pt-8 md:pb-14">
			<p class="cat-label relative flex flex-wrap justify-between gap-x-4 gap-y-1 text-muted">
				<span>{{ t('site.hero.strip1') }}</span>
				<span>{{ t('site.hero.strip2') }}</span>
			</p>
			<div class="relative mt-4 grid grid-cols-1 gap-6 md:mt-6 md:grid-cols-12 md:gap-x-6">
				<div class="md:col-span-5">
					<h1 id="hero-title" class="text-[clamp(2.4rem,4.3vw,4rem)] leading-[0.94] tracking-[-0.025em]">
						{{ t('site.hero.h1a') }}<br />
						<em class="text-primary md:block">{{ t('site.hero.h1b') }}</em>
						{{ t('site.hero.h1c') }}
					</h1>
					<p class="mt-5 max-w-[34ch] text-lg leading-snug">{{ t('site.hero.lead') }}</p>
					<div class="mt-5 flex flex-wrap gap-3">
						<Button href="#pesan" variant="accent" size="lg">{{ t('site.hero.cta1') }}</Button>
						<Button href="#menu" variant="secondary" size="lg">{{ t('site.hero.cta2') }}</Button>
					</div>
					<dl class="frame mt-6 text-sm md:hidden">
						<div v-for="r in rows" :key="r.k" class="grid grid-cols-[5.2rem_1fr] gap-3 border-b border-line px-3 py-2 last:border-b-0">
							<dt class="cat-label pt-0.5 text-muted">{{ r.k }}</dt>
							<dd class="tnum font-bold">{{ r.v }}</dd>
						</div>
					</dl>
				</div>

				<div class="relative md:col-span-7 md:self-start">
					<div class="frame frame-hard bg-accent dark:bg-surface-2">
						<ThreeCanvas :load="loadScene" :label="t('site.hero.visual')" :options="card" class="aspect-[5/4]">
							<template #fallback>
								<div class="grid size-full place-items-center p-[4%]">
									<div class="frame frame-hard w-full max-w-[40rem] bg-[oklch(0.96_0.03_90)] p-4 text-[oklch(0.24_0.035_50)] sm:p-6">
										<p class="font-display text-2xl leading-none sm:text-3xl">{{ card.brand }}</p>
										<p class="cat-label mt-1 text-[oklch(0.5_0.17_28)]">{{ card.no }}</p>
										<ul class="mt-3 text-sm font-bold sm:text-base">
											<li v-for="r in card.rows" :key="r.code" class="flex items-center gap-2 border-b border-[oklch(0.24_0.035_50/0.3)] py-1.5">
												<span class="grid size-5 shrink-0 place-items-center rounded-sm border-2 border-current text-[oklch(0.5_0.17_28)]" aria-hidden="true">{{ r.on ? '✓' : '' }}</span>
												<span class="min-w-0 flex-1 truncate">{{ r.name }}</span>
												<span class="tnum">{{ r.price }}</span>
											</li>
										</ul>
									</div>
								</div>
							</template>
						</ThreeCanvas>
					</div>
					<p class="hand frame frame-hard absolute bottom-[6%] left-[6%] flex -rotate-2 items-center gap-1.5 bg-surface px-2.5 py-1.5 text-[0.8rem] leading-tight whitespace-nowrap text-fg sm:text-sm">
						{{ t('site.hero.note1') }}
						<svg viewBox="0 0 28 12" class="h-3 w-7 shrink-0 -rotate-45" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 6h24M19 1l6 5-6 5" /></svg>
					</p>
					<p class="hand frame frame-hard absolute top-2 right-2 rotate-2 bg-surface px-2.5 py-1.5 text-[0.8rem] leading-tight whitespace-nowrap text-fg sm:text-sm">
						{{ t('site.hero.note2') }}
					</p>
				</div>
			</div>
		</div>
	</section>
</template>
