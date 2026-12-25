<script setup>
import { computed } from 'vue';
import PageHeader from '../../lib/components/PageHeader.vue';
import Card from '../../lib/components/Card.vue';
import Badge from '../../lib/components/Badge.vue';
import Spark from '../../lib/charts/Spark.vue';
import Gauge from '../../lib/charts/Gauge.vue';
import StackBars from '../../lib/charts/StackBars.vue';
import DonutChart from '../../lib/charts/DonutChart.vue';
import HBars from '../../lib/charts/HBars.vue';
import Heatmap from '../../lib/charts/Heatmap.vue';
import { createRng, REF_DATE } from '../../lib/data/dummy.js';
import { t, tm, i18n } from '../../lib/i18n/index.js';
import { formatRupiah, formatRupiahShort, formatPercent, formatDate } from '../../lib/utils/format.js';
import { useTitle } from '../../lib/utils/head.js';

useTitle(() => `${t('nav.dashboard')} · ${t('brand.name')}`);

const rng = createRng(99);
const agenda = computed(() => tm('dash.agendaItems'));
const tone = { done: 'success', now: 'accent', next: 'neutral', late: 'danger' };
const dotColor = { done: 'bg-ok', now: 'bg-accent', next: 'bg-line', late: 'bg-bad' };

const weekdays = computed(() => tm('dash.weekdays'));
const days = Array.from({ length: 7 }, (_, k) => {
	const d = new Date(REF_DATE.getTime() - (6 - k) * 86400000);
	const dow = d.getUTCDay();
	const f = dow === 0 || dow === 6 ? 1.35 : dow === 5 ? 1.12 : 1;
	return { dow, bowls: Math.round((rng.int(3900, 4500) * f) / 100) * 100, extras: Math.round((rng.int(520, 760) * f) / 10) * 10, drinks: Math.round((rng.int(380, 520) * f) / 10) * 10 };
});
const stack = computed(() => days.map((d) => ({ label: weekdays.value[d.dow], bowls: d.bowls * 1000, extras: d.extras * 1000, drinks: d.drinks * 1000 })));
const series = computed(() => [
	{ key: 'bowls', label: t('dash.s.bowls'), color: 'var(--c1)' },
	{ key: 'extras', label: t('dash.s.extras'), color: 'var(--c2)' },
	{ key: 'drinks', label: t('dash.s.drinks'), color: 'var(--c3)' }
]);
const todayRev = days[6].bowls * 1000 + days[6].extras * 1000 + days[6].drinks * 1000;
const yestRev = days[5].bowls * 1000 + days[5].extras * 1000 + days[5].drinks * 1000;
const bowlsToday = 187;
const sparkRev = days.map((d) => d.bowls + d.extras + d.drinks);
const sparkBowls = [221, 238, 205, 247, 262, 198, 187];
const sparkLeft = [410, 380, 352, 340, 330, 318, 312];

const pay = computed(() => [
	{ label: t('payment.qris'), value: 52 },
	{ label: t('payment.tunai'), value: 41 },
	{ label: t('payment.transfer'), value: 7 }
]);
const sources = computed(() => tm('dash.sources').map((s, i) => ({ label: s, value: [46, 31, 14, 9, 6][i] })));
const hours = ['09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20'];
const heat = computed(() => {
	const r = createRng(5);
	const peak = [0.2, 0.35, 0.7, 1, 0.9, 0.45, 0.3, 0.35, 0.6, 0.95, 0.8, 0.4];
	return days.map((d) => ({ label: weekdays.value[d.dow], cells: peak.map((p) => Math.round(p * (d.dow === 0 || d.dow === 6 ? 34 : 24) * r.float(0.8, 1.15))) }));
});
</script>

<template>
	<PageHeader :title="t('nav.dashboard')">
		<template #actions><p class="cat-label text-muted">{{ formatDate(REF_DATE, 'full', i18n.intl) }}</p></template>
	</PageHeader>

	<div class="frame frame-hard mb-5 grid grid-cols-1 divide-y-2 divide-ink sm:grid-cols-[1.5fr_1fr_1fr] sm:divide-x-2 sm:divide-y-0">
		<div class="flex items-center justify-between gap-3 p-3">
			<div class="min-w-0"><p class="cat-label text-muted">{{ t('dash.k.bowls') }}</p><p class="tnum font-display text-5xl leading-none">{{ bowlsToday }}</p><p class="tnum mt-1 text-xs font-bold text-bad">{{ formatPercent(bowlsToday / 198 - 1, i18n.intl) }} {{ t('dash.k.vsYest') }}</p></div>
			<Spark :values="sparkBowls" />
		</div>
		<div class="flex items-center justify-between gap-3 p-3">
			<div class="min-w-0"><p class="cat-label text-muted">{{ t('dash.k.revenue') }}</p><p class="tnum font-display text-3xl leading-none">{{ formatRupiahShort(todayRev, i18n.intl) }}</p><p class="tnum mt-1 text-xs font-bold text-ok">+{{ formatPercent(todayRev / yestRev - 1, i18n.intl) }} {{ t('dash.k.vsYest') }}</p></div>
			<Spark :values="sparkRev" color="var(--c2)" />
		</div>
		<div class="flex items-center justify-between gap-3 p-3">
			<div class="min-w-0"><p class="cat-label text-muted">{{ t('dash.k.left') }}</p><p class="tnum font-display text-3xl leading-none">312</p><p class="mt-1 text-xs text-muted">{{ t('dash.k.leftNote') }}</p></div>
			<Spark :values="sparkLeft" color="var(--c3)" />
		</div>
	</div>

	<div class="grid grid-cols-1 gap-4 xl:grid-cols-12">
		<div class="grid min-w-0 grid-cols-1 content-start gap-4 xl:col-span-5">
		<Card :title="t('dash.agendaTitle')">
			<ol class="relative">
				<li v-for="(a, i) in agenda" :key="a.time + a.text" class="relative grid grid-cols-[3rem_1.25rem_1fr] items-start gap-x-2 pb-4 last:pb-0">
					<span class="tnum pt-0.5 text-sm font-extrabold">{{ a.time }}</span>
					<span class="relative flex h-full justify-center">
						<span :class="['z-10 mt-1.5 size-3 rounded-full border-2 border-ink', dotColor[a.state]]"></span>
						<span v-if="i < agenda.length - 1" class="absolute top-4 -bottom-5 w-0.5 bg-ink/40"></span>
					</span>
					<div class="flex min-w-0 flex-wrap items-start justify-between gap-x-2 gap-y-1">
						<span class="min-w-0 flex-1 text-sm font-bold">{{ a.text }}</span>
						<Badge :tone="tone[a.state]">{{ t(`dash.state.${a.state}`) }}</Badge>
					</div>
				</li>
			</ol>
		</Card>
		<Card :title="t('dash.c.heat')"><Heatmap :rows="heat" :cols="hours" :unit="t('dash.c.heatUnit')" :aria-label="t('dash.c.heat')" /></Card>
		</div>

		<div class="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:col-span-7">
			<Card :title="t('dash.c.capacity')"><Gauge :value="bowlsToday" :max="300" :value-text="String(bowlsToday)" :label="t('dash.c.capLabel')" :sub="formatPercent(bowlsToday / 300, i18n.intl)" :aria-label="t('dash.c.capacity')" /></Card>
			<Card :title="t('dash.c.pay')"><DonutChart :data="pay" :format="(v) => v + '%'" :center-value="String(bowlsToday)" :center-label="t('dash.c.payCenter')" :aria-label="t('dash.c.pay')" /></Card>
			<Card :title="t('dash.c.week')" class="sm:col-span-2"><StackBars :data="stack" :series="series" :format="(v) => formatRupiahShort(v, i18n.intl)" :aria-label="t('dash.c.week')" /></Card>
			<Card :title="t('dash.c.source')" class="sm:col-span-2"><HBars :items="sources" :format="(v) => v + '%'" :aria-label="t('dash.c.source')" /></Card>
		</div>
	</div>
</template>
