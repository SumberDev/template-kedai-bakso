<script setup>
import SiteNav from './landing/SiteNav.vue';
import Hero from './landing/Hero.vue';
import Anatomy from './landing/Anatomy.vue';
import MenuBoard from './landing/MenuBoard.vue';
import Story from './landing/Story.vue';
import Tunnel from './landing/Tunnel.vue';
import Frozen from './landing/Frozen.vue';
import Reviews from './landing/Reviews.vue';
import Faq from './landing/Faq.vue';
import Visit from './landing/Visit.vue';
import SiteFooter from './landing/SiteFooter.vue';
import { t } from '../lib/i18n/index.js';
import { useTitle } from '../lib/utils/head.js';

useTitle(() => `${t('brand.name')}: ${t('site.meta.title')}`);
</script>

<template>
	<a href="#isi" class="sr-only z-[60] rounded-lg bg-accent px-4 py-2 text-accent-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3">{{ t('a11y.skipToContent') }}</a>
	<SiteNav />
	<main id="isi">
		<Hero />
		<Anatomy />
		<MenuBoard />
		<Story />
		<Tunnel />
		<Frozen />
		<Reviews />
		<Faq />
		<Visit />
	</main>
	<SiteFooter />
</template>
