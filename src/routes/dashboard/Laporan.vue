<script setup>
import { computed, reactive, ref } from 'vue';
import { Plus, Pencil, Trash2 } from '@lucide/vue';
import PageHeader from '../../lib/components/PageHeader.vue';
import DataTable from '../../lib/components/DataTable.vue';
import Badge from '../../lib/components/Badge.vue';
import Button from '../../lib/components/Button.vue';
import Card from '../../lib/components/Card.vue';
import Modal from '../../lib/components/Modal.vue';
import Input from '../../lib/components/Input.vue';
import Select from '../../lib/components/Select.vue';
import ConfirmModal from '../../lib/components/ConfirmModal.vue';
import MiniStat from '../../lib/components/MiniStat.vue';
import SplitBar from '../../lib/components/SplitBar.vue';
import HBars from '../../lib/charts/HBars.vue';
import Spark from '../../lib/charts/Spark.vue';
import { STATUS_TONE } from '../../lib/config/status.js';
import { useCrud } from '../../lib/utils/crud.js';
import { toast } from '../../lib/stores/toast.js';
import { t, i18n } from '../../lib/i18n/index.js';
import { formatRupiah, formatDate, formatNumber } from '../../lib/utils/format.js';
import { useTitle } from '../../lib/utils/head.js';
import DonutChart from '../../lib/charts/DonutChart.vue';
import LineChart from '../../lib/charts/LineChart.vue';
import { Download } from '@lucide/vue';
import { makeDaily } from '../../lib/data/dummy.js';
import { formatRupiahShort, formatPercent } from '../../lib/utils/format.js';

useTitle(() => `${t('nav.reports')} · ${t('brand.name')}`);
const daily = makeDaily(60);
const current = daily.slice(30);
const previous = daily.slice(0, 30);
const rows = [...current].reverse();
const columns = computed(() => [
	{ key: 'date', label: t('reports.col.date'), sortable: true },
	{ key: 'bowls', label: t('reports.col.bowls'), sortable: true, align: 'right' },
	{ key: 'revenue', label: t('reports.col.revenue'), sortable: true, align: 'right' },
	{ key: 'cost', label: t('reports.col.cost'), align: 'right', hideBelow: 'md' },
	{ key: 'costPerBowl', label: t('reports.col.cpb'), align: 'right', hideBelow: 'lg' },
	{ key: 'margin', label: t('reports.col.margin'), sortable: true, align: 'right' },
	{ key: 'top', label: t('reports.col.top'), hideBelow: 'md' }
]);
const sum = (arr, k) => arr.reduce((s, r) => s + r[k], 0);
const totalRev = sum(current, 'revenue');
const totalBowls = sum(current, 'bowls');
const margin = (totalRev - sum(current, 'cost')) / totalRev;
const delta = totalRev / sum(previous, 'revenue') - 1;
const line = computed(() => current.map((r, i) => ({ label: String(i + 1), value: r.revenue })));
const compare = computed(() => previous.map((r, i) => ({ label: String(i + 1), value: r.revenue })));
const top = computed(() => {
	const m = new Map();
	for (const r of current) m.set(r.top, (m.get(r.top) ?? 0) + 1);
	return [...m.entries()].sort((a, b) => b[1] - a[1]).map(([label, value]) => ({ label, value }));
});
const weekend = computed(() => {
	let we = 0;
	let wd = 0;
	for (const r of current) {
		const dow = new Date(r.date).getUTCDay();
		if (dow === 0 || dow === 6) we += r.revenue;
		else wd += r.revenue;
	}
	return [
		{ label: t('reports.weekdayLabel'), value: Math.round(wd / 1e5) / 10 },
		{ label: t('reports.weekendLabel'), value: Math.round(we / 1e5) / 10 }
	];
});
const sparkMargin = current.map((r) => r.margin);
const sparkCpb = current.map((r) => r.costPerBowl);
function exportCsv() {
	toast.success(t('toast.exportStarted'));
}
</script>

<template>
	<PageHeader :title="t('nav.reports')">
		<template #actions>
			<Button variant="secondary" @click="exportCsv"><Download class="size-4" aria-hidden="true" />{{ t('action.export') }}</Button>
		</template>
	</PageHeader>

	<div class="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
		<MiniStat :label="t('reports.sum.revenue')" :value="formatRupiahShort(totalRev, i18n.intl)" :sub="(delta >= 0 ? '+' : '') + formatPercent(delta, i18n.intl) + ' ' + t('reports.vsPrev')" />
		<MiniStat :label="t('reports.sum.bowls')" :value="formatNumber(totalBowls, i18n.intl)" :sub="t('reports.sum.perDay', { n: Math.round(totalBowls / 30) })" />
		<MiniStat :label="t('reports.sum.margin')" :value="formatPercent(margin, i18n.intl)"><Spark :values="sparkMargin" :w="140" :h="28" /></MiniStat>
		<MiniStat :label="t('reports.sum.cpb')" :value="formatRupiah(Math.round(sum(current, 'cost') / totalBowls / 50) * 50)"><Spark :values="sparkCpb" :w="140" :h="28" color="var(--c3)" /></MiniStat>
	</div>

	<div class="mb-5 grid grid-cols-1 items-start gap-4 xl:grid-cols-3">
		<Card :title="t('reports.chart.revenue')" class="xl:col-span-2">
			<LineChart :data="line" :compare="compare" :format="(v) => formatRupiahShort(v, i18n.intl)" :aria-label="t('reports.chart.revenue')" />
			<p class="mt-2 flex gap-4 text-xs text-muted"><span class="flex items-center gap-1.5"><span class="h-0.5 w-5 bg-[var(--c1)]"></span>{{ t('reports.thisPeriod') }}</span><span class="flex items-center gap-1.5"><span class="h-0.5 w-5 border-t-2 border-dashed border-[var(--c2)]"></span>{{ t('reports.lastPeriod') }}</span></p>
		</Card>
		<Card :title="t('reports.chart.top')">
			<HBars :items="top" :format="(v) => v + ' ' + t('reports.days')" :aria-label="t('reports.chart.top')" />
			<h3 class="cat-label mt-5 mb-2 text-muted">{{ t('reports.chart.weekend') }}</h3>
			<DonutChart :data="weekend" :format="(v) => t('common.jt', { n: formatNumber(v, i18n.intl) })" :center-value="t('common.jt', { n: Math.round(totalRev / 1e6) })" :aria-label="t('reports.chart.weekend')" />
		</Card>
	</div>

	<DataTable :rows="rows" :columns="columns" :search-keys="['top', 'id']" :page-size="10">
		<template #cell="{ row, col }">
			<span v-if="col.key === 'date'" class="tnum whitespace-nowrap">{{ formatDate(row.date, 'medium', i18n.intl) }}</span>
			<span v-else-if="col.key === 'bowls'" class="tnum">{{ row.bowls }}</span>
			<span v-else-if="col.key === 'revenue'" class="tnum whitespace-nowrap font-bold">{{ formatRupiah(row.revenue) }}</span>
			<span v-else-if="col.key === 'cost'" class="tnum whitespace-nowrap">{{ formatRupiah(row.cost) }}</span>
			<span v-else-if="col.key === 'costPerBowl'" class="tnum whitespace-nowrap">{{ formatRupiah(row.costPerBowl) }}</span>
			<span v-else-if="col.key === 'margin'" class="tnum font-bold">{{ formatPercent(row.margin, i18n.intl) }}</span>
			<template v-else>{{ row[col.key] }}</template>
		</template>
	</DataTable>
</template>
