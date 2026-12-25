<script setup>
/**
 * Batang SVG: tunggal atau bertumpuk. Sumbu, kisi, tooltip, legenda.
 * series: [{ key, label, color }], data: [{ label, <key>: number }]
 */
import { computed, ref } from 'vue';

const props = defineProps({
	/** @type {import('vue').PropType<Record<string, any>[]>} */
	data: { type: Array, required: true },
	/** @type {import('vue').PropType<{ key: string, label: string, color: string }[]>} */
	series: { type: Array, required: true },
	/** @type {import('vue').PropType<(v: number) => string>} */
	format: { type: Function, default: (v) => String(v) },
	height: { type: Number, default: 220 },
	ariaLabel: { type: String, required: true },
	legend: { type: Boolean, default: true }
});
const W = 560;
const pad = { t: 12, r: 8, b: 30, l: 64 };
const hover = ref(/** @type {number | null} */ (null));
const totals = computed(() => props.data.map((d) => props.series.reduce((s, k) => s + (d[k.key] || 0), 0)));
const max = computed(() => {
	const m = Math.max(1, ...totals.value);
	const mag = 10 ** Math.floor(Math.log10(m));
	return Math.ceil((m * 1.08) / mag) * mag;
});
const innerH = computed(() => props.height - pad.t - pad.b);
const innerW = W - pad.l - pad.r;
const slot = computed(() => innerW / props.data.length);
const bw = computed(() => Math.min(46, slot.value * 0.62));
const y = (v) => pad.t + innerH.value - (v / max.value) * innerH.value;
const ticks = computed(() => [0, 0.5, 1].map((f) => f * max.value));
const bars = computed(() =>
	props.data.map((d, i) => {
		let acc = 0;
		const x = pad.l + slot.value * i + (slot.value - bw.value) / 2;
		return {
			i,
			x,
			label: d.label,
			parts: props.series.map((k) => {
				const v = d[k.key] || 0;
				const top = y(acc + v);
				const h = y(acc) - top;
				acc += v;
				return { key: k.key, color: k.color, top, h, v };
			})
		};
	})
);
</script>

<template>
	<div class="relative">
		<svg :viewBox="`0 0 ${W} ${height}`" class="h-auto w-full select-none" role="img" :aria-label="ariaLabel" @pointerleave="hover = null">
			<g v-for="(tk, i) in ticks" :key="i">
				<line :x1="pad.l" :x2="W - pad.r" :y1="y(tk)" :y2="y(tk)" stroke="var(--chart-grid)" :stroke-dasharray="tk === 0 ? '' : '3 4'" />
				<text :x="pad.l - 6" :y="y(tk)" dy="0.32em" text-anchor="end" class="fill-muted text-[16px]">{{ format(tk) }}</text>
			</g>
			<g v-for="b in bars" :key="b.i" @pointermove="hover = b.i" @pointerenter="hover = b.i">
				<rect :x="b.x - 4" :y="pad.t" :width="bw + 8" :height="innerH" fill="transparent" />
				<rect
					v-for="p in b.parts"
					:key="p.key"
					:x="b.x"
					:y="p.top"
					:width="bw"
					:height="Math.max(0, p.h)"
					:fill="p.color"
					:opacity="hover == null || hover === b.i ? 1 : 0.45"
					stroke="var(--surface)"
					stroke-width="1"
				/>
				<text :x="b.x + bw / 2" :y="height - 8" text-anchor="middle" class="fill-muted text-[16px]">{{ b.label }}</text>
			</g>
		</svg>
		<div
			v-if="hover != null"
			class="frame frame-hard pointer-events-none absolute top-0 z-10 w-40 -translate-x-1/2 px-2.5 py-1.5 text-xs"
			:style="{ left: `${Math.min(80, Math.max(20, ((pad.l + slot * hover + slot / 2) / W) * 100))}%` }"
		>
			<p class="font-bold text-fg">{{ bars[hover].label }}</p>
			<p v-for="p in bars[hover].parts" :key="p.key" class="flex justify-between gap-2 text-muted tabular-nums">
				<span class="flex items-center gap-1.5"><span class="size-2 rounded-sm" :style="{ background: p.color }"></span>{{ series.find((s) => s.key === p.key)?.label }}</span>
				<span class="text-fg">{{ format(p.v) }}</span>
			</p>
		</div>
		<ul v-if="legend && series.length > 1" class="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
			<li v-for="s in series" :key="s.key" class="flex items-center gap-1.5">
				<span class="size-3 rounded-[3px] border border-ink" :style="{ background: s.color }"></span>{{ s.label }}
			</li>
		</ul>
	</div>
</template>
