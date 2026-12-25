<script setup>
/** Heatmap hari x jam. rows: [{ label, cells: number[] }], cols: string[] */
import { computed, ref } from 'vue';

const props = defineProps({
	/** @type {import('vue').PropType<{ label: string, cells: number[] }[]>} */
	rows: { type: Array, required: true },
	/** @type {import('vue').PropType<string[]>} */
	cols: { type: Array, required: true },
	unit: { type: String, default: '' },
	ariaLabel: { type: String, required: true }
});
const max = computed(() => Math.max(1, ...props.rows.flatMap((r) => r.cells)));
const tip = ref('');
/** @param {number} v */
const shade = (v) => `color-mix(in oklab, var(--c1) ${Math.round(8 + (v / max.value) * 88)}%, var(--surface-2))`;
</script>

<template>
	<div role="img" :aria-label="ariaLabel" class="min-w-0">
		<div class="grid gap-[3px]" :style="{ gridTemplateColumns: `2.4rem repeat(${cols.length}, minmax(0, 1fr))` }">
			<span></span>
			<span v-for="c in cols" :key="c" class="text-center text-[10px] text-muted tabular-nums">{{ c }}</span>
			<template v-for="r in rows" :key="r.label">
				<span class="self-center text-[11px] font-bold text-muted">{{ r.label }}</span>
				<span
					v-for="(v, i) in r.cells"
					:key="i"
					class="aspect-square rounded-[3px] border border-ink/25"
					:style="{ background: shade(v) }"
					:title="`${r.label} ${cols[i]}: ${v} ${unit}`"
					@pointerenter="tip = `${r.label} ${cols[i]}: ${v} ${unit}`"
				></span>
			</template>
		</div>
		<p class="mt-2 min-h-4 text-xs text-muted tabular-nums" aria-hidden="true">{{ tip }}</p>
	</div>
</template>
