<script setup>
/**
 * Kartu KPI. <Stat :label="t('kpi.revenue')" :value="formatRupiah(x)" :delta="0.124" :icon="Wallet" :hint="t('kpi.vsLastMonth')" />
 * delta = rasio (0.12 = +12%). invert = true kalau turun itu bagus (mis. komplain).
 */
import { computed } from 'vue';
import { TrendingUp, TrendingDown } from '@lucide/vue';
import { formatPercent } from '../utils/format.js';
import { i18n } from '../i18n/index.js';

const props = defineProps({
	label: { type: String, required: true },
	value: { type: String, required: true },
	delta: { type: Number, default: undefined },
	hint: { type: String, default: undefined },
	icon: { type: [Object, Function], default: undefined },
	invert: { type: Boolean, default: false }
});

const good = computed(() => (props.delta == null ? true : props.invert ? props.delta <= 0 : props.delta >= 0));
</script>

<template>
	<div class="min-w-0 frame frame-hard p-4">
		<div class="flex items-start justify-between gap-3">
			<p class="cat-label text-muted">{{ label }}</p>
			<span v-if="icon" class="grid size-9 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary-soft-fg">
				<component :is="icon" class="size-[18px]" aria-hidden="true" />
			</span>
		</div>
		<p class="mt-2 font-display text-3xl text-fg tabular-nums">{{ value }}</p>
		<p v-if="delta != null || hint" class="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-muted">
			<span
				v-if="delta != null"
				:class="['inline-flex items-center gap-0.5 font-semibold', good ? 'text-ok' : 'text-bad']"
			>
				<TrendingUp v-if="delta >= 0" class="size-3.5" aria-hidden="true" />
				<TrendingDown v-else class="size-3.5" aria-hidden="true" />
				{{ delta >= 0 ? '+' : '' }}{{ formatPercent(delta, i18n.intl) }}
			</span>
			<span v-if="hint">{{ hint }}</span>
		</p>
	</div>
</template>
