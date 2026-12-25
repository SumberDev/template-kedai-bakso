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
import { FROZEN_STATUS, FROZEN_FLOW, REF_DATE, makeFrozenOrders } from '../../lib/data/dummy.js';

useTitle(() => `${t('nav.frozen')} · ${t('brand.name')}`);
const { rows, add, update, remove } = useCrud(makeFrozenOrders(30), 'BKU');
const KINDS = ['halus', 'urat', 'campur'];
const PRICE = { halus: 85000, urat: 95000, campur: 90000 };
const filter = ref('all');
const shown = computed(() => (filter.value === 'all' ? rows.value : rows.value.filter((r) => r.pay === filter.value)));
const filterOptions = computed(() => [{ value: 'all', label: t('common.allPay') }, ...FROZEN_STATUS.map((s) => ({ value: s, label: t(`status.${s}`) }))]);
const columns = computed(() => [
	{ key: 'id', label: t('frozen.col.id'), sortable: true },
	{ key: 'customer', label: t('frozen.col.customer'), sortable: true },
	{ key: 'kind', label: t('frozen.col.kind'), hideBelow: 'md' },
	{ key: 'kg', label: t('frozen.col.kg'), sortable: true, align: 'right' },
	{ key: 'total', label: t('frozen.col.total'), sortable: true, align: 'right' },
	{ key: 'ship', label: t('frozen.col.ship'), sortable: true, hideBelow: 'lg' },
	{ key: 'pay', label: t('frozen.col.pay') },
	{ key: 'flow', label: t('frozen.col.flow'), hideBelow: 'md' }
]);
const kgBars = computed(() => KINDS.map((k) => ({ label: t(`kind.${k}`), value: rows.value.filter((r) => r.kind === k).reduce((s, r) => s + r.kg, 0) })));
const payParts = computed(() => FROZEN_STATUS.map((s, i) => ({ label: t(`status.${s}`), value: rows.value.filter((r) => r.pay === s).length, color: ['var(--c4)', 'var(--c2)', 'var(--c3)'][i] })));
const flowParts = computed(() => FROZEN_FLOW.map((s, i) => ({ label: t(`status.${s}`), value: rows.value.filter((r) => r.flow === s).length, color: ['var(--c2)', 'var(--c1)', 'var(--c4)'][i] })));
const unpaid = computed(() => rows.value.filter((r) => r.pay !== 'paid').reduce((s, r) => s + r.total, 0));

const open = ref(false);
const editId = ref('');
const askDelete = ref(false);
const target = ref(null);
const blank = { customer: '', phone: '', address: '', kind: 'halus', kg: 2, ship: '2026-12-28', pay: 'unpaid', flow: 'packing' };
const form = reactive({ ...blank });
const errors = reactive({ customer: '', kg: '', address: '' });
const kindOptions = computed(() => KINDS.map((k) => ({ value: k, label: t(`kind.${k}`) })));
const payOptions = computed(() => FROZEN_STATUS.map((s) => ({ value: s, label: t(`status.${s}`) })));
const flowOptions = computed(() => FROZEN_FLOW.map((s) => ({ value: s, label: t(`status.${s}`) })));
function openAdd() {
	editId.value = '';
	Object.assign(form, blank);
	errors.customer = errors.kg = errors.address = '';
	open.value = true;
}
function openEdit(row) {
	editId.value = row.id;
	Object.assign(form, { customer: row.customer, phone: row.phone, address: row.address, kind: row.kind, kg: row.kg, ship: row.ship.slice(0, 10), pay: row.pay, flow: row.flow });
	errors.customer = errors.kg = errors.address = '';
	open.value = true;
}
function save() {
	errors.customer = form.customer.trim().length >= 3 ? '' : t('validation.required');
	errors.address = form.address.trim().length >= 5 ? '' : t('validation.required');
	errors.kg = Number(form.kg) >= 1 && Number(form.kg) <= 100 ? '' : t('validation.number');
	if (errors.customer || errors.kg || errors.address) return;
	const kg = Number(form.kg);
	const total = Math.round((kg * PRICE[form.kind] * (kg >= 5 ? 0.92 : 1)) / 500) * 500;
	const data = { customer: form.customer, phone: form.phone || '0812-0000-0000', address: form.address, kind: form.kind, buyer: kg >= 5 ? 'reseller' : 'home', kg, total, ship: new Date(`${form.ship}T09:00:00+07:00`).toISOString(), pay: form.pay, flow: form.flow };
	if (editId.value) {
		update(editId.value, data);
		toast.success(t('toast.updated'));
	} else {
		add(data);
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
	<PageHeader :title="t('nav.frozen')">
		<template #actions>
			<Button data-testid="open-modal" variant="accent" @click="openAdd"><Plus class="size-4" aria-hidden="true" />{{ t('frozen.add') }}</Button>
		</template>
	</PageHeader>

	<div class="mb-5 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
		<MiniStat :label="t('frozen.sum.kg')"><HBars :items="kgBars" :format="(v) => v + ' kg'" :aria-label="t('frozen.sum.kg')" /></MiniStat>
		<MiniStat :label="t('frozen.sum.pay')"><SplitBar :parts="payParts" :aria-label="t('frozen.sum.pay')" /></MiniStat>
		<MiniStat :label="t('frozen.sum.flow')"><SplitBar :parts="flowParts" :aria-label="t('frozen.sum.flow')" /></MiniStat>
		<MiniStat :label="t('frozen.sum.unpaid')" :value="formatRupiah(unpaid)" />
	</div>

	<DataTable :rows="shown" :columns="columns" :search-keys="['id', 'customer', 'address']" :page-size="10">
		<template #toolbar><Select v-model="filter" :options="filterOptions" :aria-label="t('common.filterPay')" class="w-48" /></template>
		<template #cell="{ row, col }">
			<span v-if="col.key === 'id'" class="cat-label whitespace-nowrap">{{ row.id }}</span>
			<span v-else-if="col.key === 'customer'" class="font-bold">{{ row.customer }}<span class="block text-xs font-normal text-muted">{{ t(`frozen.buyer.${row.buyer}`) }}, {{ row.address }}</span></span>
			<span v-else-if="col.key === 'kind'">{{ t(`kind.${row.kind}`) }}</span>
			<span v-else-if="col.key === 'kg'" class="tnum">{{ t('common.kg', { n: row.kg }) }}</span>
			<span v-else-if="col.key === 'total'" class="tnum whitespace-nowrap font-bold">{{ formatRupiah(row.total) }}</span>
			<span v-else-if="col.key === 'ship'" class="tnum whitespace-nowrap">{{ formatDate(row.ship, 'medium', i18n.intl) }}</span>
			<Badge v-else-if="col.key === 'pay'" :tone="STATUS_TONE[row.pay]">{{ t(`status.${row.pay}`) }}</Badge>
			<Badge v-else-if="col.key === 'flow'" :tone="STATUS_TONE[row.flow]">{{ t(`status.${row.flow}`) }}</Badge>
			<template v-else>{{ row[col.key] }}</template>
		</template>
		<template #actions="{ row }">
			<Button variant="ghost" size="icon" :aria-label="t('action.edit')" @click="openEdit(row)"><Pencil class="size-4" aria-hidden="true" /></Button>
			<Button variant="ghost" size="icon" :aria-label="t('action.delete')" @click="ask(row)"><Trash2 class="size-4" aria-hidden="true" /></Button>
		</template>
	</DataTable>

	<Modal v-model:open="open" :title="editId ? t('frozen.edit') : t('frozen.add')">
		<form id="frozen-form" class="grid grid-cols-1 gap-4 sm:grid-cols-2" novalidate @submit.prevent="save">
			<Input v-model="form.customer" :label="t('frozen.col.customer')" :error="errors.customer" required />
			<Input v-model="form.phone" :label="t('form.phone')" type="tel" />
			<Input v-model="form.address" class="sm:col-span-2" :label="t('form.address')" :error="errors.address" required />
			<Select v-model="form.kind" :label="t('frozen.col.kind')" :options="kindOptions" />
			<Input v-model="form.kg" :label="t('frozen.col.kg')" type="number" min="1" :error="errors.kg" />
			<Input v-model="form.ship" :label="t('frozen.col.ship')" type="date" />
			<Select v-model="form.pay" :label="t('frozen.col.pay')" :options="payOptions" />
			<Select v-model="form.flow" :label="t('frozen.col.flow')" :options="flowOptions" />
		</form>
		<template #footer>
			<Button variant="secondary" @click="open = false">{{ t('action.cancel') }}</Button>
			<Button type="submit" form="frozen-form" variant="accent">{{ t('action.save') }}</Button>
		</template>
	</Modal>
	<ConfirmModal v-model:open="askDelete" :title="t('confirm.title')" :text="t('confirm.text', { name: target?.id ?? '' })" @confirm="doDelete" />
</template>
