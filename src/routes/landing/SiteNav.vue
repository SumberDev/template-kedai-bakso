<script setup>
import { ref } from 'vue';
import { Menu, X } from '@lucide/vue';
import Mark from './Mark.vue';
import Button from '../../lib/components/Button.vue';
import ThemeToggle from '../../lib/layout/ThemeToggle.vue';
import LangToggle from '../../lib/layout/LangToggle.vue';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

const open = ref(false);
const links = [
	['#menu', 'site.nav.menu'],
	['#bedah', 'site.nav.bedah'],
	['#galeri', 'site.nav.galeri'],
	['#beku', 'site.nav.beku'],
	['#ulasan', 'site.nav.ulasan'],
	['#lokasi', 'site.nav.lokasi']
];
</script>

<template>
	<header class="sticky top-0 z-40 border-b-2 border-ink bg-page/95 backdrop-blur">
		<div class="mx-auto flex h-16 max-w-[1200px] items-center gap-2 px-3 sm:px-4">
			<a :href="link('/')" class="flex min-w-0 items-center gap-2" :aria-label="t('brand.name')">
				<Mark class="hidden min-[420px]:block" />
				<span class="truncate font-display text-lg leading-none min-[420px]:text-xl sm:text-2xl">{{ t('brand.name') }}</span>
			</a>
			<nav class="ml-6 hidden items-center gap-1 lg:flex" :aria-label="t('a11y.mainNav')">
				<a v-for="l in links" :key="l[0]" :href="l[0]" class="rounded-md px-2.5 py-2 text-sm font-bold hover:bg-surface-2">{{ t(l[1]) }}</a>
			</nav>
			<div class="ml-auto flex items-center gap-0.5 sm:gap-1">
				<LangToggle />
				<ThemeToggle />
				<Button :href="'#pesan'" variant="accent" size="sm" class="ml-0.5 !h-10 px-2.5 sm:ml-1 sm:px-3">{{ t('site.nav.order') }}</Button>
				<a :href="link('/login')" class="ml-1 hidden px-2 text-sm font-bold text-muted underline decoration-dotted underline-offset-4 hover:text-fg lg:inline-block">{{ t('site.nav.login') }}</a>
				<button
					type="button"
					class="grid size-10 place-items-center rounded-md border-2 border-ink lg:hidden"
					:aria-expanded="open"
					aria-controls="site-menu"
					:aria-label="open ? t('a11y.closeMenu') : t('site.nav.openMenu')"
					@click="open = !open"
				>
					<X v-if="open" class="size-5" aria-hidden="true" />
					<Menu v-else class="size-5" aria-hidden="true" />
				</button>
			</div>
		</div>
		<nav v-show="open" id="site-menu" class="border-t-2 border-ink bg-surface lg:hidden" :aria-label="t('site.nav.mobile')">
			<ul class="mx-auto grid max-w-[1200px] grid-cols-2 gap-px bg-line">
				<li v-for="l in links" :key="l[0]" class="bg-surface">
					<a :href="l[0]" class="block px-4 py-3.5 text-sm font-bold" @click="open = false">{{ t(l[1]) }}</a>
				</li>
				<li class="col-span-2 bg-surface">
					<a :href="link('/login')" class="block px-4 py-3.5 text-sm font-bold text-muted" @click="open = false">{{ t('site.nav.login') }}</a>
				</li>
			</ul>
		</nav>
	</header>
</template>
