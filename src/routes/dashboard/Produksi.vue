<script setup>
import { computed, reactive, ref } from 'vue';
import { Plus, Pencil, Trash2 } from '@lucide/vue';
import PageHeader from '../../lib/components/PageHeader.vue';
import DataTable from '../../lib/components/DataTable.vue';
import Badge from '../../lib/components/Badge.vue';
import Button from '../../lib/components/Button.vue';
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
import { BATCH_KINDS, BATCH_STATUS, REF_DATE, makeBatches } from '../../lib/data/dummy.js';

useTitle(() => `${t('nav.production')} · ${t('brand.name')}`);
const { rows, add, update, remove } = useCrud(makeBatches(12), 'BT');
const filter = ref('all');
const shown = computed(() => (filter.value === 'all' ? rows.value : rows.value.filter((r) => r.kind === filter.value)));
const filterOptions = computed(() => [{ value: 'all', label: t('common.allKinds') }, ...BATCH_KINDS.map((k) => ({ value: k, label: t(`kind.${k}`) }))]);
const columns = computed(() => [
	{ key: 'id', label: t('production.col.id'), sortable: true },
	{ key: 'date', label: t('production.col.date'), sortable: true },
	{ key: 'kind', label: t('production.col.kind'), sortable: true },
	{ key: 'beef', label: t('production.col.beef'), sortable: true, align: 'right' },
	{ key: 'pieces', label: t('production.col.pieces'), sortable: true, align: 'right', hideBelow: 'md' },
	{ key: 'sold', label: t('production.col.sold'), align: 'right', hideBelow: 'lg' },
	{ key: 'frozen', label: t('production.col.frozen'), align: 'right', sortable: true },
	{ key: 'status', label: t('production.col.status') }
]);
const latest = computed(() => rows.value.slice(0, 3));
const kgBars = computed(() => BATCH_KINDS.map((k) => ({ label: t(`kind.${k}`), value: rows.value.filter((r) => r.kind === k && new Date(r.date) > new Date(REF_DATE.getTime() - 7 * 86400000)).reduce((s, r) => s + r.beef, 0) })));
const perDay = computed(() => {
	const m = new Map();
	for (const r of rows.value) m.set(r.date, (m.get(r.date) ?? 0) + r.pieces);
	return [...m.values()].slice(0, 12).reverse();
});
const frozenTotal = computed(() => rows.value.reduce((s, r) => s + r.frozen, 0));
const todayBeef = computed(() => latest.value.reduce((s, r) => s + r.beef, 0));
const statusParts = computed(() => BATCH_STATUS.map((s, i) => ({ label: t(`status.${s}`), value: rows.value.filter((r) => r.status === s).length, color: ['var(--c2)', 'var(--c1)', 'var(--c4)', 'var(--c5)'][i] })));

const open = ref(false);
const editId = ref('');
const askDelete = ref(false);
const target = ref(null);
const form = reactive({ kind: 'halus', beef: 15, pieces: 390, status: 'ground' });
const errors = reactive({ beef: '', pieces: '' });
const kindOptions = computed(() => BATCH_KINDS.map((k) => ({ value: k, label: t(`kind.${k}`) })));
const statusOptions = computed(() => BATCH_STATUS.map((s) => ({ value: s, label: t(`status.${s}`) })));
function openAdd() {
	editId.value = '';
	Object.assign(form, { kind: 'halus', beef: 15, pieces: 390, status: 'ground' });
	errors.beef = errors.pieces = '';
	open.value = true;
}
function openEdit(row) {
	editId.value = row.id;
	Object.assign(form, { kind: row.kind, beef: row.beef, pieces: row.pieces, status: row.status });
	errors.beef = errors.pieces = '';
	open.value = true;
}
function save() {
	errors.beef = Number(form.beef) > 0 && Number(form.beef) <= 80 ? '' : t('validation.number');
	errors.pieces = Number(form.pieces) > 0 ? '' : t('validation.number');
	if (errors.beef || errors.pieces) return;
	const data = { kind: form.kind, beef: Number(form.beef), pieces: Number(form.pieces), status: form.status };
	if (editId.value) {
		update(editId.value, data);
		toast.success(t('toast.updated'));
	} else {
		add({ ...data, date: REF_DATE.toISOString(), sold: 0, frozen: Number(form.pieces) });
		toast.success(t('toast.created'));
	}
	open.value = false;
}
function ask(row) {
	target.value = row;
	askDelete.value = true;
}
function doDelete() {
	remove(target.value.id);
	toast.success(t('toast.deleted'));
}
</script>

<template>
	<PageHeader :title="t('nav.production')">
		<template #actions>
			<Button data-testid="open-modal" variant="accent" @click="openAdd"><Plus class="size-4" aria-hidden="true" />{{ t('production.add') }}</Button>
		</template>
	</PageHeader>

	<div class="mb-5 grid grid-cols-1 gap-3 md:grid-cols-3">
		<MiniStat :label="t('production.sum.beef')"><HBars :items="kgBars" :format="(v) => v + ' kg'" :aria-label="t('production.sum.beef')" /></MiniStat>
		<MiniStat :label="t('production.sum.pieces')" :value="formatNumber(perDay[perDay.length - 1] ?? 0, i18n.intl)" :sub="t('production.sum.today', { kg: todayBeef })"><Spark :values="perDay" :w="160" :h="32" /></MiniStat>
		<MiniStat :label="t('production.sum.frozen')" :value="formatNumber(frozenTotal, i18n.intl)"><SplitBar :parts="statusParts" :aria-label="t('production.sum.frozen')" /></MiniStat>
	</div>

	<DataTable :rows="shown" :columns="columns" :search-keys="['id', 'kind']" :page-size="10">
		<template #toolbar><Select v-model="filter" :options="filterOptions" :aria-label="t('common.filterKind')" class="w-48" /></template>
		<template #cell="{ row, col }">
			<span v-if="col.key === 'id'" class="cat-label whitespace-nowrap">{{ row.id }}</span>
			<span v-else-if="col.key === 'date'" class="tnum whitespace-nowrap">{{ formatDate(row.date, 'medium', i18n.intl) }}</span>
			<span v-else-if="col.key === 'kind'" class="font-bold">{{ t(`kind.${row.kind}`) }}</span>
			<span v-else-if="col.key === 'beef'" class="tnum">{{ t('common.kg', { n: row.beef }) }}</span>
			<span v-else-if="['pieces', 'sold', 'frozen'].includes(col.key)" class="tnum">{{ formatNumber(row[col.key], i18n.intl) }}</span>
			<Badge v-else-if="col.key === 'status'" :tone="STATUS_TONE[row.status]">{{ t(`status.${row.status}`) }}</Badge>
			<template v-else>{{ row[col.key] }}</template>
		</template>
		<template #actions="{ row }">
			<Button variant="ghost" size="icon" :aria-label="t('action.edit')" @click="openEdit(row)"><Pencil class="size-4" aria-hidden="true" /></Button>
			<Button variant="ghost" size="icon" :aria-label="t('action.delete')" @click="ask(row)"><Trash2 class="size-4" aria-hidden="true" /></Button>
		</template>
	</DataTable>

	<Modal v-model:open="open" :title="editId ? t('production.edit') : t('production.add')">
		<form id="batch-form" class="grid grid-cols-1 gap-4 sm:grid-cols-2" novalidate @submit.prevent="save">
			<Select v-model="form.kind" :label="t('production.col.kind')" :options="kindOptions" />
			<Select v-model="form.status" :label="t('production.col.status')" :options="statusOptions" />
			<Input v-model="form.beef" :label="t('production.f.beef')" type="number" min="1" :error="errors.beef" />
			<Input v-model="form.pieces" :label="t('production.col.pieces')" type="number" min="1" :error="errors.pieces" />
		</form>
		<template #footer>
			<Button variant="secondary" @click="open = false">{{ t('action.cancel') }}</Button>
			<Button type="submit" form="batch-form" variant="accent">{{ t('action.save') }}</Button>
		</template>
	</Modal>
	<ConfirmModal v-model:open="askDelete" :title="t('confirm.title')" :text="t('confirm.text', { name: target?.id ?? '' })" @confirm="doDelete" />
</template>
