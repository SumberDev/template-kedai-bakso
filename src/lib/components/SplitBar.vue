<script setup>
/** Batang horizontal bersegmen (komposisi). parts: [{ label, value, color }] */
import { computed } from 'vue';

const props = defineProps({
	/** @type {import('vue').PropType<{ label: string, value: number, color: string }[]>} */
	parts: { type: Array, required: true },
	ariaLabel: { type: String, required: true }
});
const total = computed(() => props.parts.reduce((s, p) => s + p.value, 0) || 1);
</script>

<template>
	<div>
		<div class="flex h-5 overflow-hidden rounded-[4px] border-2 border-ink" role="img" :aria-label="ariaLabel">
			<span v-for="p in parts" :key="p.label" :style="{ width: `${(p.value / total) * 100}%`, background: p.color }" class="border-r-2 border-ink last:border-r-0"></span>
		</div>
		<ul class="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
			<li v-for="p in parts" :key="p.label" class="flex items-center gap-1.5">
				<span class="size-2.5 rounded-[2px] border border-ink" :style="{ background: p.color }"></span>{{ p.label }} <b class="tnum text-fg">{{ p.value }}</b>
			</li>
		</ul>
	</div>
</template>
