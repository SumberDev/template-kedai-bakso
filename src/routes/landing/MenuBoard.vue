<script setup>
import { computed, ref } from 'vue';
import Photo from '../../lib/components/Photo.vue';
import { t, tm } from '../../lib/i18n/index.js';

const tabs = computed(() => tm('site.menu.tabs'));
const active = ref(0);
/** @param {KeyboardEvent} e */
function onKey(e) {
	const n = tabs.value.length;
	if (e.key === 'ArrowRight') active.value = (active.value + 1) % n;
	else if (e.key === 'ArrowLeft') active.value = (active.value + n - 1) % n;
	else return;
	e.preventDefault();
	document.getElementById(`tab-${active.value}`)?.focus();
}
</script>

<template>
	<section id="menu" class="border-b-2 border-ink" aria-labelledby="menu-title">
		<div class="cols-12 mx-auto max-w-[1200px] px-3 py-12 sm:px-4 md:py-16">
			<div class="relative grid grid-cols-1 gap-6 md:grid-cols-12">
				<div class="md:sticky md:top-20 md:col-span-7 md:self-start">
					<p class="cat-label text-muted">{{ t('site.menu.page') }}</p>
					<h2 id="menu-title" class="mt-2 text-4xl leading-[0.98] sm:text-5xl">{{ t('site.menu.title1') }} <em class="text-primary">{{ t('site.menu.title2') }}</em></h2>
					<div class="mt-6 flex flex-wrap gap-2" role="tablist" :aria-label="t('site.menu.tablist')" @keydown="onKey">
						<button
							v-for="(tab, i) in tabs"
							:id="`tab-${i}`"
							:key="tab.name"
							type="button"
							role="tab"
							:aria-selected="active === i"
							:aria-controls="`panel-${i}`"
							:tabindex="active === i ? 0 : -1"
							:class="['sticker h-11 rounded-lg px-4 text-sm font-bold', active === i ? 'bg-accent text-accent-fg' : 'bg-surface']"
							@click="active = i"
						>
							{{ tab.name }}
						</button>
					</div>
					<template v-for="(tab, i) in tabs" :key="tab.name">
						<div v-show="active === i" :id="`panel-${i}`" role="tabpanel" :aria-labelledby="`tab-${i}`" class="frame frame-hard mt-5 p-3 sm:p-5">
							<ul>
								<li v-for="it in tab.items" :key="it.code" class="border-b border-line py-3 first:pt-0 last:border-b-0 last:pb-0">
									<div class="flex items-baseline gap-2">
										<span class="cat-label shrink-0 text-muted">{{ it.code }}</span>
										<h3 class="min-w-0 font-sans text-lg font-extrabold tracking-normal">{{ it.name }}</h3>
										<span class="leader" aria-hidden="true"></span>
										<span class="font-display text-2xl tnum whitespace-nowrap">{{ it.price }}</span>
									</div>
									<p class="mt-0.5 max-w-[52ch] pl-0 text-sm text-muted sm:pl-14">{{ it.desc }}</p>
								</li>
							</ul>
						</div>
					</template>
					<p class="mt-4 max-w-[52ch] text-sm text-muted">{{ t('site.menu.foot') }}</p>
				</div>
				<div class="grid grid-cols-2 items-start gap-4 md:col-span-5 md:grid-cols-1">
					<figure class="frame frame-hard m-0 overflow-hidden">
						<div class="aspect-[4/5]"><Photo n="10" :alt="t('site.menu.alt1')" sizes="(min-width: 768px) 30vw, 48vw" /></div>
						<figcaption class="border-t-2 border-ink px-3 py-2 text-xs"><b class="cat-label">{{ t('site.menu.fig1') }}</b> {{ t('site.menu.cap1') }}</figcaption>
					</figure>
					<figure class="frame frame-hard m-0 overflow-hidden md:ml-10">
						<div class="aspect-[4/3]"><Photo n="02" :alt="t('site.menu.alt2')" sizes="(min-width: 768px) 24vw, 48vw" /></div>
						<figcaption class="border-t-2 border-ink px-3 py-2 text-xs"><b class="cat-label">{{ t('site.menu.fig2') }}</b> {{ t('site.menu.cap2') }}</figcaption>
					</figure>
				</div>
			</div>
		</div>
	</section>
</template>
