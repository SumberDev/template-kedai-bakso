<script setup>
/** Navbar dashboard. data-testid="sidebar-toggle" WAJIB dipertahankan (dipakai QA). */
import { Menu, PanelLeftClose, PanelLeftOpen, LogOut } from '@lucide/vue';
import Breadcrumb from './Breadcrumb.vue';
import ThemeToggle from './ThemeToggle.vue';
import LangToggle from './LangToggle.vue';
import { ui } from '../stores/ui.js';
import { t } from '../i18n/index.js';
import { link } from '../utils/paths.js';
</script>

<template>
	<header class="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-2 border-b-2 border-ink bg-page/95 px-3 backdrop-blur sm:px-5 lg:px-6">
		<button
			type="button"
			data-testid="sidebar-toggle"
			class="grid size-11 shrink-0 place-items-center rounded-lg border-2 border-ink bg-surface transition hover:bg-surface-2"
			aria-controls="app-sidebar"
			:aria-expanded="ui.desktop ? !ui.collapsed : ui.mobileOpen"
			:aria-label="t('a11y.toggleSidebar')"
			@click="ui.toggleSidebar()"
		>
			<Menu class="size-5 lg:hidden" aria-hidden="true" />
			<PanelLeftClose class="hidden size-5 lg:block lg:sidebar-collapsed:hidden" aria-hidden="true" />
			<PanelLeftOpen class="hidden size-5 lg:sidebar-collapsed:block" aria-hidden="true" />
		</button>

		<Breadcrumb class="flex-1" />

		<div class="flex shrink-0 items-center gap-0.5 sm:gap-1">
			<LangToggle />
			<ThemeToggle />
			<a :href="link('/login')" class="grid size-11 place-items-center rounded-lg text-fg transition hover:bg-surface-2" :aria-label="t('navbar.logout')" :title="t('navbar.logout')">
				<LogOut class="size-[18px]" aria-hidden="true" />
			</a>
		</div>
	</header>
</template>
