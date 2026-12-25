<script setup>
import { computed, ref } from 'vue';
import { useScrub } from '../../lib/utils/scrub.js';
import { t, tm } from '../../lib/i18n/index.js';

const root = ref(null);
useScrub(root, { minWidth: 768 });
const parts = computed(() => tm('site.bedah.parts'));
/** y callout (assembled) dan jarak angkat tiap lapisan */
const lift = [0, 50, 115, 185, 250, 315];
</script>

<template>
	<section id="bedah" ref="root" class="bedah relative border-b-2 border-ink md:h-[250vh]" aria-labelledby="bedah-title" style="--p: 1">
		<div class="mx-auto max-w-[1200px] px-3 py-10 sm:px-4 md:sticky md:top-16 md:flex md:h-[calc(100dvh-4rem)] md:items-center md:py-4">
			<div class="grid w-full grid-cols-1 items-center gap-8 md:h-full md:max-h-[44rem] md:grid-cols-12 md:gap-10">
				<figure class="m-0 md:col-span-6 md:flex md:h-full md:min-h-0 md:justify-center">
					<svg viewBox="40 40 380 600" class="mx-auto h-auto max-h-[78vh] w-full max-w-[24rem] md:h-full md:max-h-full md:w-auto" role="img" :aria-label="t('site.bedah.alt')" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
						<line x1="200" y1="60" x2="200" y2="640" stroke-width="1.5" stroke-dasharray="3 7" :style="{ opacity: 'clamp(0, calc(var(--p) * 4), 0.6)' }" />
						<!-- 6 taburan -->
						<g :style="{ transform: `translateY(calc((0.35 + var(--p) * 0.65) * -${lift[5]}px))` }">
							<g fill="var(--accent)">
								<rect x="150" y="388" width="14" height="5" rx="2" transform="rotate(20 157 390)" />
								<rect x="196" y="380" width="14" height="5" rx="2" transform="rotate(-30 203 382)" />
								<rect x="236" y="392" width="14" height="5" rx="2" transform="rotate(50 243 394)" />
								<rect x="178" y="398" width="14" height="5" rx="2" />
								<rect x="260" y="384" width="14" height="5" rx="2" transform="rotate(-15 267 386)" />
							</g>
							<g fill="var(--ok)">
								<path d="M120 400c8-14 22-14 28-4-8 8-20 10-28 4Z" />
								<path d="M270 404c8-12 22-12 28-2-8 8-20 9-28 2Z" />
							</g>
							<g :style="{ opacity: 'clamp(0, calc(var(--p) * 3 - 0.4), 1)' }">
								<path d="M298 396H352" stroke-width="1.8" /><circle cx="368" cy="396" r="15" fill="var(--accent)" /><text x="368" y="402" text-anchor="middle" fill="var(--accent-fg)" stroke="none" font-size="17" font-weight="800">6</text>
							</g>
						</g>
						<!-- 5 tetelan -->
						<g :style="{ transform: `translateY(calc((0.35 + var(--p) * 0.65) * -${lift[4]}px))` }">
							<path d="M118 428c-6-18 16-30 36-26 18 4 22 20 10 30-14 10-40 12-46-4Z" fill="var(--c3)" fill-opacity="0.55" />
							<path d="M246 430c0-16 20-26 38-20 16 6 14 22 0 28-14 6-38 4-38-8Z" fill="var(--c3)" fill-opacity="0.55" />
							<path d="M132 418l18 4M262 420l16 6" stroke-width="2" />
							<g :style="{ opacity: 'clamp(0, calc(var(--p) * 3 - 0.4), 1)' }">
								<path d="M284 424H352" stroke-width="1.8" /><circle cx="368" cy="412" r="15" fill="var(--accent)" /><text x="368" y="418" text-anchor="middle" fill="var(--accent-fg)" stroke="none" font-size="17" font-weight="800">5</text><path d="M352 424L362 424" /><path d="M360 424L368 427" stroke-width="0" />
							</g>
						</g>
						<!-- 4 pentol -->
						<g :style="{ transform: `translateY(calc((0.35 + var(--p) * 0.65) * -${lift[3]}px))` }">
							<circle cx="150" cy="440" r="26" fill="var(--surface-2)" />
							<circle cx="208" cy="432" r="28" fill="var(--surface-2)" />
							<circle cx="262" cy="444" r="24" fill="var(--surface-2)" />
							<path d="M140 428h.1M160 446h.1M200 424h.1M218 440h.1M252 436h.1M270 452h.1" stroke-width="4" />
							<ellipse cx="206" cy="402" rx="24" ry="18" fill="var(--paper)" />
							<ellipse cx="206" cy="404" rx="11" ry="8" fill="var(--accent)" />
							<g :style="{ opacity: 'clamp(0, calc(var(--p) * 3 - 0.4), 1)' }">
								<path d="M288 436H352" stroke-width="1.8" /><circle cx="368" cy="436" r="15" fill="var(--accent)" /><text x="368" y="442" text-anchor="middle" fill="var(--accent-fg)" stroke="none" font-size="17" font-weight="800">4</text>
							</g>
						</g>
						<!-- 3 mie -->
						<g :style="{ transform: `translateY(calc((0.35 + var(--p) * 0.65) * -${lift[2]}px))` }">
							<path d="M92 462c20-30 46 20 68-6s40 24 62-4 44 22 70-2 36 14 54-6" stroke-width="3.4" />
							<path d="M96 472c22-26 44 18 66-4s42 22 64-2 44 20 66 0 34 12 50-4" stroke-width="3.4" />
							<path d="M104 482c22-22 42 14 64-4s40 18 62-2 40 18 64 0" stroke-width="3.4" />
							<g :style="{ opacity: 'clamp(0, calc(var(--p) * 3 - 0.4), 1)' }">
								<path d="M320 470L352 456" stroke-width="1.8" /><circle cx="368" cy="452" r="15" fill="var(--accent)" /><text x="368" y="458" text-anchor="middle" fill="var(--accent-fg)" stroke="none" font-size="17" font-weight="800">3</text>
							</g>
						</g>
						<!-- 2 kuah -->
						<g :style="{ transform: `translateY(calc((0.35 + var(--p) * 0.65) * -${lift[1]}px))` }">
							<ellipse cx="200" cy="472" rx="128" ry="22" fill="var(--accent)" fill-opacity="0.42" />
							<path d="M120 474q14 6 28 0M190 480q14 6 28 0M250 472q12 5 24 0" stroke-width="2" />
							<g :style="{ opacity: 'clamp(0, calc(var(--p) * 3 - 0.4), 1)' }">
								<path d="M328 476H352" stroke-width="1.8" /><circle cx="368" cy="478" r="15" fill="var(--accent)" /><text x="368" y="484" text-anchor="middle" fill="var(--accent-fg)" stroke="none" font-size="17" font-weight="800">2</text>
							</g>
						</g>
						<!-- 1 mangkuk -->
						<g>
							<path d="M60 470C60 562 120 602 200 602s140-40 140-132Z" fill="var(--surface)" />
							<path d="M150 602l-6 20h112l-6-20" fill="var(--surface-2)" />
							<ellipse cx="200" cy="470" rx="140" ry="26" fill="var(--surface-2)" />
							<path d="M92 520q108 40 216 0" stroke-width="2" stroke-dasharray="2 7" />
							<path d="M300 545H352" stroke-width="1.8" /><circle cx="368" cy="545" r="15" fill="var(--accent)" /><text x="368" y="551" text-anchor="middle" fill="var(--accent-fg)" stroke="none" font-size="17" font-weight="800">1</text>
						</g>
					</svg>
					<figcaption class="sr-only">{{ t('site.bedah.alt') }}</figcaption>
				</figure>

				<div class="md:col-span-6">
					<p class="cat-label opacity-80">{{ t('site.bedah.page') }}</p>
					<h2 id="bedah-title" class="mt-2 max-w-[16ch] text-4xl leading-[0.98] sm:text-5xl md:text-[clamp(2.2rem,4.6vh+1rem,3.8rem)]">
						{{ t('site.bedah.title1') }} <em class="text-accent">{{ t('site.bedah.title2') }}</em>
					</h2>
					<p class="mt-4 max-w-[44ch] text-base opacity-90">{{ t('site.bedah.lead') }}</p>
					<ol class="mt-5 grid grid-cols-1 border-t-2 border-[var(--ink)] sm:grid-cols-2">
						<li v-for="(p, i) in parts" :key="p.name" class="flex items-start gap-3 border-b border-[oklch(0.93_0.04_88/0.3)] py-2.5 sm:odd:pr-4 sm:even:pl-4 sm:even:border-l sm:even:border-l-[oklch(0.93_0.04_88/0.3)]">
							<span class="grid size-7 shrink-0 place-items-center rounded-full border-2 border-[var(--ink)] bg-accent text-xs font-extrabold text-accent-fg">{{ i + 1 }}</span>
							<span class="min-w-0"><b class="block">{{ p.name }}</b><span class="text-sm opacity-80">{{ p.short }}</span></span>
						</li>
					</ol>
				</div>
			</div>
		</div>
	</section>
</template>

<style scoped>
.bedah {
	--ink: oklch(0.93 0.04 88);
	--surface: oklch(0.22 0.016 55);
	--surface-2: oklch(0.3 0.02 55);
	--paper: oklch(0.93 0.04 88);
	background: oklch(0.17 0.013 55);
	color: oklch(0.93 0.04 88);
	background-image: linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px);
	background-size: 48px 48px;
}
</style>
