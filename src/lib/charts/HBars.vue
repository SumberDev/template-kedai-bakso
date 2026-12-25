<script setup>
/** Bar horizontal peringkat. items: [{ label, value, color? }] */
import { computed } from 'vue';

const props = defineProps({
	/** @type {import('vue').PropType<{ label: string, value: number, color?: string }[]>} */
	items: { type: Array, required: true },
	/** @type {import('vue').PropType<(v: number) => string>} */
	format: { type: Function, default: (v) => String(v) },
	ariaLabel: { type: String, required: true }
});
const max = computed(() => Math.max(1, ...props.items.map((i) => i.value)));
</script>

<template>
	<ul class="grid grid-cols-1 gap-2.5" role="list" :aria-label="ariaLabel">
		<li v-for="(it, i) in items" :key="it.label" class="grid grid-cols-[minmax(0,7rem)_1fr_auto] items-center gap-2 text-sm">
			<span class="truncate text-fg">{{ it.label }}</span>
			<span class="h-4 rounded-[3px] bg-surface-2">
				<span
					class="block h-full rounded-[3px] border-2 border-ink"
					:style="{ width: `${Math.max(4, (it.value / max) * 100)}%`, background: it.color ?? (i === 0 ? 'var(--c2)' : 'var(--c1)') }"
				></span>
			</span>
			<span class="w-14 text-right font-bold tabular-nums text-fg">{{ format(it.value) }}</span>
		</li>
	</ul>
</template>
