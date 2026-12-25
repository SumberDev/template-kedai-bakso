<script setup>
import { t } from '../../lib/i18n/index.js';
</script>

<template>
	<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" class="size-full" role="img" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
		<rect width="400" height="300" fill="var(--surface-2)" stroke="none" />
		<path d="M120 40h160l14 34v184a10 10 0 0 1-10 10H116a10 10 0 0 1-10-10V74Z" fill="var(--surface)" />
		<path d="M106 74h188M126 52h148" stroke-width="2" stroke-dasharray="4 5" />
		<g fill="var(--paper)"><circle cx="160" cy="214" r="22" /><circle cx="206" cy="222" r="22" /><circle cx="250" cy="212" r="20" /><circle cx="182" cy="188" r="20" /><circle cx="230" cy="186" r="20" /></g>
		<rect x="140" y="92" width="120" height="62" rx="6" fill="var(--accent)" />
		<text x="200" y="130" text-anchor="middle" fill="var(--accent-fg)" stroke="none" font-size="34" font-weight="800" style="font-family: var(--font-display)">{{ t('common.kg', { n: 1 }) }}</text>
		<text x="200" y="146" text-anchor="middle" fill="var(--accent-fg)" stroke="none" font-size="11" font-weight="800" letter-spacing="2">{{ t('site.frozen.packCode') }}</text>
	</svg>
</template>
