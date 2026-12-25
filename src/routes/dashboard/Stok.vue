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
import { makeStock, REF_DATE } from '../../lib/data/dummy.js';

useTitle(() => `${t('nav.stock')} · ${t('brand.name')}`);
const { rows, add, update, remove } = useCrud(makeStock(), 'BHN');
const filter = ref('all');
const stateOf = (r) => (r.qty <= 0 ? 'out' : r.qty < r.min * 0.6 ? 'low' : r.qty < r.min ? 'warn' : 'ok');
const shown = computed(() => (filter.value === 'all' ? rows.value : rows.value.filter((r) => stateOf(r) === filter.value)));
const filterOptions = computed(() => [{ value: 'all', label: t('common.allStatus') }, ...['ok', 'warn', 'low', 'out'].map((s) => ({ value: s, label: t(`status.${s}`) }))]);
const columns = computed(() => [
	{ key: 'name', label: t('stock.col.name'), sortable: true },
	{ key: 'qty', label: t('stock.col.qty'), sortable: true },
	{ key: 'min', label: t('stock.col.min'), align: 'right', hideBelow: 'md' },
	{ key: 'price', label: t('stock.col.price'), align: 'right', sortable: true, hideBelow: 'lg' },
	{ key: 'supplier', label: t('stock.col.supplier'), hideBelow: 'lg' },
	{ key: 'restock', label: t('stock.col.restock'), sortable: true, hideBelow: 'md' },
	{ key: 'status', label: t('stock.col.status') }
]);
const parts = computed(() => ['ok', 'warn', 'low', 'out'].map((s, i) => ({ label: t(`status.${s}`), value: rows.value.filter((r) => stateOf(r) === s).length, color: ['var(--c4)', 'var(--c2)', 'var(--c3)', 'var(--c5)'][i] })));
const tight = computed(() => [...rows.value].filter((r) => r.qty < r.min).sort((a, b) => a.qty / a.min - b.qty / b.min).slice(0, 4).map((r) => ({ label: r.name, value: Math.round((r.qty / r.min) * 100), color: 'var(--c3)' })));
const worth = computed(() => rows.value.reduce((s, r) => s + r.qty * r.price, 0));

const open = ref(false);
const editId = ref('');
const askDelete = ref(false);
const target = ref(null);
const blank = { name: '', unit: 'kg', qty: 0, min: 5, price: 10000, supplier: '' };
const form = reactive({ ...blank });
const errors = reactive({ name: '', qty: '', price: '' });
const unitOptions = ['kg', 'liter', 'botol', 'bal', 'pak', 'tabung', 'balok', 'papan', 'kotak'].map((u) => ({ value: u, label: u }));
function openAdd() {
	editId.value = '';
	Object.assign(form, blank);
	errors.name = errors.qty = errors.price = '';
	open.value = true;
}
function openEdit(row) {
	editId.value = row.id;
	Object.assign(form, { name: row.name, unit: row.unit, qty: row.qty, min: row.min, price: row.price, supplier: row.supplier });
	errors.name = errors.qty = errors.price = '';
	open.value = true;
}
function save() {
	errors.name = form.name.trim().length >= 3 ? '' : t('validation.required');
	errors.qty = Number(form.qty) >= 0 ? '' : t('validation.number');
	errors.price = Number(form.price) > 0 ? '' : t('validation.number');
	if (errors.name || errors.qty || errors.price) return;
	const data = { name: form.name, unit: form.unit, qty: Number(form.qty), min: Number(form.min), price: Number(form.price), supplier: form.supplier || t('common.none') };
	if (editId.value) {
		update(editId.value, { ...data, restock: REF_DATE.toISOString() });
		toast.success(t('toast.updated'));
	} else {
		add({ ...data, restock: REF_DATE.toISOString(), status: 'ok' });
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
	<PageHeader :title="t('nav.stock')">
		<template #actions>
			<Button data-testid="open-modal" variant="accent" @click="openAdd"><Plus class="size-4" aria-hidden="true" />{{ t('stock.add') }}</Button>
		</template>
	</PageHeader>

	<div class="mb-5 grid grid-cols-1 gap-3 md:grid-cols-3">
		<MiniStat :label="t('stock.sum.state')"><SplitBar :parts="parts" :aria-label="t('stock.sum.state')" /></MiniStat>
		<MiniStat :label="t('stock.sum.tight')"><HBars v-if="tight.length" :items="tight" :format="(v) => v + '%'" :aria-label="t('stock.sum.tight')" /><p v-else class="text-sm text-muted">{{ t('common.none') }}</p></MiniStat>
		<MiniStat :label="t('stock.sum.worth')" :value="formatRupiah(worth)" :sub="t('stock.sum.items', { n: rows.length })" />
	</div>

	<DataTable :rows="shown" :columns="columns" :search-keys="['id', 'name', 'supplier']" :page-size="10">
		<template #toolbar><Select v-model="filter" :options="filterOptions" :aria-label="t('common.filterStatus')" class="w-48" /></template>
		<template #cell="{ row, col }">
			<span v-if="col.key === 'name'" class="font-bold">{{ row.name }}<span class="cat-label block text-muted">{{ row.id }}</span></span>
			<div v-else-if="col.key === 'qty'" class="min-w-24">
				<span class="tnum font-bold">{{ row.qty }} {{ row.unit }}</span>
				<span class="mt-1 block h-2 rounded-[2px] bg-surface-2"><span class="block h-full rounded-[2px] border border-ink" :style="{ width: Math.min(100, (row.qty / (row.min * 2)) * 100) + '%', background: stateOf(row) === 'ok' ? 'var(--c4)' : 'var(--c3)' }"></span></span>
			</div>
			<span v-else-if="col.key === 'min'" class="tnum">{{ row.min }} {{ row.unit }}</span>
			<span v-else-if="col.key === 'price'" class="tnum whitespace-nowrap">{{ formatRupiah(row.price) }}</span>
			<span v-else-if="col.key === 'restock'" class="tnum whitespace-nowrap">{{ formatDate(row.restock, 'medium', i18n.intl) }}</span>
			<Badge v-else-if="col.key === 'status'" :tone="STATUS_TONE[stateOf(row)]">{{ t(`status.${stateOf(row)}`) }}</Badge>
			<template v-else>{{ row[col.key] }}</template>
		</template>
		<template #actions="{ row }">
			<Button variant="ghost" size="icon" :aria-label="t('action.edit')" @click="openEdit(row)"><Pencil class="size-4" aria-hidden="true" /></Button>
			<Button variant="ghost" size="icon" :aria-label="t('action.delete')" @click="ask(row)"><Trash2 class="size-4" aria-hidden="true" /></Button>
		</template>
	</DataTable>

	<Modal v-model:open="open" :title="editId ? t('stock.edit') : t('stock.add')">
		<form id="stock-form" class="grid grid-cols-1 gap-4 sm:grid-cols-2" novalidate @submit.prevent="save">
			<Input v-model="form.name" class="sm:col-span-2" :label="t('stock.col.name')" :error="errors.name" required />
			<Select v-model="form.unit" :label="t('stock.f.unit')" :options="unitOptions" />
			<Input v-model="form.qty" :label="t('stock.col.qty')" type="number" min="0" step="any" :error="errors.qty" />
			<Input v-model="form.min" :label="t('stock.col.min')" type="number" min="0" step="any" />
			<Input v-model="form.price" :label="t('stock.col.price')" type="number" min="1" :error="errors.price" />
			<Input v-model="form.supplier" class="sm:col-span-2" :label="t('stock.col.supplier')" />
		</form>
		<template #footer>
			<Button variant="secondary" @click="open = false">{{ t('action.cancel') }}</Button>
			<Button type="submit" form="stock-form" variant="accent">{{ t('action.save') }}</Button>
		</template>
	</Modal>
	<ConfirmModal v-model:open="askDelete" :title="t('confirm.title')" :text="t('confirm.text', { name: target?.name ?? '' })" @confirm="doDelete" />
</template>
