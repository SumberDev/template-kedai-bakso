<script setup>
/**
 * Sidebar warna brand. Penanda aktif = callout bernomor (lingkaran + garis penunjuk).
 * data-testid="sidebar" + data-state WAJIB dipertahankan (dipakai QA).
 */
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { X } from '@lucide/vue';
import Logo from './Logo.vue';
import { NAV } from '../config/nav.js';
import { ui } from '../stores/ui.js';
import { t } from '../i18n/index.js';
import { link } from '../utils/paths.js';

const route = useRoute();
const current = computed(() => (route.path.length > 1 ? route.path.replace(/\/$/, '') : route.path));
/** @param {string} href */
const isActive = (href) => (href === '/dashboard' ? current.value === href : current.value === href || current.value.startsWith(`${href}/`));
</script>

<template>
	<button
		v-if="ui.mobileOpen && !ui.desktop"
		type="button"
		class="fixed inset-0 z-40 bg-black/60 lg:hidden"
		:aria-label="t('a11y.closeMenu')"
		@click="ui.closeMobile()"
	></button>

	<aside
		id="app-sidebar"
		data-testid="sidebar"
		:data-state="ui.sidebarState"
		:inert="!ui.desktop && !ui.mobileOpen"
		:aria-label="t('a11y.sidebar')"
		:class="[
			'fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col border-r-2 border-ink bg-side text-side-fg transition-[translate,width] duration-200 ease-out',
			ui.mobileOpen ? 'translate-x-0' : '-translate-x-full',
			'lg:sticky lg:top-0 lg:z-30 lg:h-dvh lg:w-72 lg:translate-x-0 lg:sidebar-collapsed:w-[5rem]'
		]"
	>
		<div class="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-side-line px-4 lg:sidebar-collapsed:justify-center lg:sidebar-collapsed:px-0">
			<Logo :href="link('/dashboard')" class="lg:sidebar-collapsed:[&>span:last-child]:sr-only" />
			<button type="button" class="grid size-10 place-items-center rounded-lg border border-side-line lg:hidden" :aria-label="t('a11y.closeMenu')" @click="ui.closeMobile()">
				<X class="size-5" aria-hidden="true" />
			</button>
		</div>

		<nav class="flex-1 overflow-y-auto px-3 py-5" :aria-label="t('a11y.mainNav')">
			<ul class="grid grid-cols-1 gap-1">
				<li v-for="item in NAV" :key="item.href">
					<a
						:href="link(item.href)"
						:title="t(item.label)"
						:aria-current="isActive(item.href) ? 'page' : undefined"
						:class="[
							'group flex min-h-12 items-center gap-3 rounded-lg px-2 transition lg:sidebar-collapsed:justify-center',
							isActive(item.href) ? 'bg-side-fg/12' : 'hover:bg-side-fg/8'
						]"
					>
						<span
							:class="[
								'grid size-9 shrink-0 place-items-center rounded-full border-2 text-xs font-extrabold tabular-nums transition',
								isActive(item.href) ? 'border-accent bg-accent text-accent-fg' : 'border-side-dim text-side-dim group-hover:border-side-fg group-hover:text-side-fg'
							]"
							aria-hidden="true"
							>{{ item.no }}</span
						>
						<span :class="['min-w-0 flex-1 font-display text-[1.25rem] leading-tight lg:sidebar-collapsed:sr-only', isActive(item.href) ? 'text-side-fg' : 'text-side-dim']">{{ t(item.label) }}</span>
						<span v-if="isActive(item.href)" class="h-0.5 w-5 shrink-0 bg-accent lg:sidebar-collapsed:hidden" aria-hidden="true"></span>
					</a>
				</li>
			</ul>
		</nav>

		<div class="shrink-0 border-t border-side-line px-4 py-3 lg:sidebar-collapsed:hidden">
			<a :href="link('/')" class="inline-flex min-h-10 items-center text-sm font-bold text-side-dim underline decoration-dotted underline-offset-4 hover:text-side-fg">{{ t('navbar.site') }}</a>
		</div>
	</aside>
</template>
