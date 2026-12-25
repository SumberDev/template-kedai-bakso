<script setup>
/** Logo + nama usaha (teks dari i18n `brand.name`). */
import Mark from '../../routes/landing/Mark.vue';
import { t } from '../i18n/index.js';
import { link } from '../utils/paths.js';

defineProps({
	href: { type: String, default: () => link('/') }
});
</script>

<template>
	<a :href="href" class="flex min-w-0 items-center gap-2.5">
		<Mark />
		<span class="truncate font-display text-xl leading-none">{{ t('brand.name') }}</span>
	</a>
</template>
