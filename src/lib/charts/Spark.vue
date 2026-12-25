<script setup>
/** Sparkline kecil di dalam KPI atau tabel. */
import { computed } from 'vue';

const props = defineProps({
	/** @type {import('vue').PropType<number[]>} */
	values: { type: Array, required: true },
	w: { type: Number, default: 88 },
	h: { type: Number, default: 28 },
	color: { type: String, default: 'var(--c1)' }
});
const d = computed(() => {
	const v = props.values;
	const min = Math.min(...v);
	const max = Math.max(...v);
	const span = max - min || 1;
	return v.map((n, i) => `${i ? 'L' : 'M'}${((i / (v.length - 1)) * (props.w - 4) + 2).toFixed(1)},${(props.h - 3 - ((n - min) / span) * (props.h - 6)).toFixed(1)}`).join(' ');
});
const last = computed(() => {
	const v = props.values;
	const min = Math.min(...v);
	const span = Math.max(...v) - min || 1;
	return [props.w - 2, props.h - 3 - ((v[v.length - 1] - min) / span) * (props.h - 6)];
});
</script>

<template>
	<svg :viewBox="`0 0 ${w} ${h}`" :width="w" :height="h" class="shrink-0" aria-hidden="true">
		<path :d="d" fill="none" :stroke="color" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
		<circle :cx="last[0]" :cy="last[1]" r="3" :fill="color" stroke="var(--surface)" stroke-width="1.5" />
	</svg>
</template>
