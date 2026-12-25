<script setup>
/** Gauge setengah lingkaran. value/max, label kecil di bawah. */
import { computed } from 'vue';

const props = defineProps({
	value: { type: Number, required: true },
	max: { type: Number, required: true },
	valueText: { type: String, required: true },
	label: { type: String, required: true },
	sub: { type: String, default: '' },
	ariaLabel: { type: String, required: true }
});
const R = 70;
const L = Math.PI * R;
const pct = computed(() => Math.min(1, props.value / props.max));
</script>

<template>
	<figure class="m-0 text-center">
		<svg viewBox="0 0 180 104" class="mx-auto h-auto w-full max-w-[16rem]" role="img" :aria-label="ariaLabel">
			<path d="M20 90 A70 70 0 0 1 160 90" fill="none" stroke="var(--surface-2)" stroke-width="16" />
			<path d="M20 90 A70 70 0 0 1 160 90" fill="none" stroke="var(--chart-grid)" stroke-width="16" stroke-dasharray="2 10" />
			<path d="M20 90 A70 70 0 0 1 160 90" fill="none" stroke="var(--c1)" stroke-width="16" :stroke-dasharray="`${L * pct} ${L}`" />
			<text x="90" y="80" text-anchor="middle" class="fill-fg" style="font-family: var(--font-display); font-size: 30px">{{ valueText }}</text>
			<text x="20" y="102" text-anchor="middle" class="fill-muted text-[10px]">0</text>
			<text x="160" y="102" text-anchor="middle" class="fill-muted text-[10px]">{{ max }}</text>
		</svg>
		<figcaption class="cat-label mt-1 text-muted">{{ label }}</figcaption>
		<p v-if="sub" class="text-xs text-muted tabular-nums">{{ sub }}</p>
	</figure>
</template>
