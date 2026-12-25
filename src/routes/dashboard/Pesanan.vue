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
import Checkbox from '../../lib/components/Checkbox.vue';
import ConfirmModal from '../../lib/components/ConfirmModal.vue';
import MiniStat from '../../lib/components/MiniStat.vue';
import SplitBar from '../../lib/components/SplitBar.vue';
import Spark from '../../lib/charts/Spark.vue';
import { STATUS_TONE } from '../../lib/config/status.js';
import { BOWLS, NOODLES, PAYMENTS, ORDER_STATUSES, REF_DATE, makeOrders } from '../../lib/data/dummy.js';
import { useCrud } from '../../lib/utils/crud.js';
import { toast } from '../../lib/stores/toast.js';
import { t, i18n } from '../../lib/i18n/index.js';
import { formatRupiah, formatDateTime } from '../../lib/utils/format.js';
import { useTitle } from '../../lib/utils/head.js';

useTitle(() => `${t('nav.orders')} · ${t('brand.name')}`);
const { rows, add, update, remove } = useCrud(makeOrders(64), 'PS');

const filter = ref('all');
const shown = computed(() => (filter.value === 'all' ? rows.value : rows.value.filter((r) => r.status === filter.value)));
const filterOptions = computed(() => [{ value: 'all', label: t('common.allStatus') }, ...ORDER_STATUSES.map((s) => ({ value: s, label: t(`status.${s}`) }))]);
const columns = computed(() => [
	{ key: 'id', label: t('orders.col.id'), sortable: true },
	{ key: 'table', label: t('orders.col.table'), sortable: true },
	{ key: 'items', label: t('orders.col.items') },
	{ key: 'noodle', label: t('orders.col.noodle'), hideBelow: 'lg' },
	{ key: 'total', label: t('orders.col.total'), sortable: true, align: 'right' },
	{ key: 'payment', label: t('orders.col.payment'), hideBelow: 'md' },
	{ key: 'status', label: t('orders.col.status'), sortable: true },
	{ key: 'at', label: t('orders.col.time'), sortable: true, hideBelow: 'md' }
]);

const colors = { queued: 'var(--c2)', cooking: 'var(--c1)', served: 'var(--c4)', paid: 'var(--c3)', cancelled: 'var(--c5)' };
const statusParts = computed(() => ORDER_STATUSES.map((s) => ({ label: t(`status.${s}`), value: rows.value.filter((r) => r.status === s).length, color: colors[s] })));
const typeParts = computed(() => [
	{ label: t('orders.type.dine'), value: rows.value.filter((r) => r.type === 'dine').length, color: 'var(--c1)' },
	{ label: t('orders.type.takeaway'), value: rows.value.filter((r) => r.type === 'takeaway').length, color: 'var(--c2)' }
]);
const revenue = computed(() => rows.value.filter((r) => r.status !== 'cancelled').reduce((s, r) => s + r.total, 0));
const spark = computed(() => rows.value.slice(0, 16).map((r) => r.total).reverse());

const open = ref(false);
const editId = ref('');
const askDelete = ref(false);
const target = ref(null);
const form = reactive({ bowl: 'BS-02', qty: 1, table: 'M1', noodle: 'mie', tetelan: false, type: 'dine', payment: 'qris', status: 'queued' });
const errors = reactive({ qty: '', table: '' });
const bowlOptions = BOWLS.map((b) => ({ value: b.code, label: `${b.code} ${b.name}` }));
const noodleOptions = computed(() => NOODLES.map((n) => ({ value: n, label: t(`noodle.${n}`) })));
const payOptions = computed(() => PAYMENTS.map((n) => ({ value: n, label: t(`payment.${n}`) })));
const statusOptions = computed(() => ORDER_STATUSES.map((s) => ({ value: s, label: t(`status.${s}`) })));
const typeOptions = computed(() => ['dine', 'takeaway'].map((n) => ({ value: n, label: t(`orders.type.${n}`) })));

function openAdd() {
	editId.value = '';
	Object.assign(form, { bowl: 'BS-02', qty: 1, table: 'M1', noodle: 'mie', tetelan: false, type: 'dine', payment: 'qris', status: 'queued' });
	errors.qty = errors.table = '';
	open.value = true;
}
function openEdit(row) {
	editId.value = row.id;
	Object.assign(form, { table: row.table, noodle: row.noodle, tetelan: row.tetelan, type: row.type, payment: row.payment, status: row.status });
	errors.qty = errors.table = '';
	open.value = true;
}
function save() {
	errors.table = form.table.trim() ? '' : t('validation.required');
	errors.qty = editId.value || (Number(form.qty) >= 1 && Number(form.qty) <= 20) ? '' : t('validation.qty');
	if (errors.table || errors.qty) return;
	if (editId.value) {
		update(editId.value, { table: form.table, noodle: form.noodle, tetelan: form.tetelan, type: form.type, payment: form.payment, status: form.status });
		toast.success(t('toast.updated'));
	} else {
		const b = BOWLS.find((x) => x.code === form.bowl) ?? BOWLS[0];
		const qty = Number(form.qty);
		add({ table: form.table, type: form.type, items: `${qty}x ${b.name.replace('Bakso ', '')}`, noodle: form.noodle, tetelan: form.tetelan, total: b.price * qty + (form.tetelan ? 8000 : 0), payment: form.payment, status: form.status, at: REF_DATE.toISOString() });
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
	<PageHeader :title="t('nav.orders')">
		<template #actions>
			<Button data-testid="open-modal" variant="accent" @click="openAdd"><Plus class="size-4" aria-hidden="true" />{{ t('orders.add') }}</Button>
		</template>
	</PageHeader>

	<div class="mb-5 grid grid-cols-1 gap-3 md:grid-cols-3">
		<MiniStat :label="t('orders.sum.queue')"><SplitBar :parts="statusParts" :aria-label="t('orders.sum.queue')" /></MiniStat>
		<MiniStat :label="t('orders.sum.revenue')" :value="formatRupiah(revenue)"><Spark :values="spark" :w="160" :h="32" /></MiniStat>
		<MiniStat :label="t('orders.sum.type')"><SplitBar :parts="typeParts" :aria-label="t('orders.sum.type')" /></MiniStat>
	</div>

	<DataTable :rows="shown" :columns="columns" :search-keys="['id', 'items', 'table']" :page-size="10">
		<template #toolbar><Select v-model="filter" :options="filterOptions" :aria-label="t('common.filterStatus')" class="w-48" /></template>
		<template #cell="{ row, col }">
			<span v-if="col.key === 'id'" class="cat-label whitespace-nowrap">{{ row.id }}</span>
			<span v-else-if="col.key === 'noodle'">{{ t(`noodle.${row.noodle}`) }}{{ row.tetelan ? ' + ' + t('orders.tetelan') : '' }}</span>
			<span v-else-if="col.key === 'total'" class="tnum whitespace-nowrap font-bold">{{ formatRupiah(row.total) }}</span>
			<span v-else-if="col.key === 'payment'">{{ t(`payment.${row.payment}`) }}</span>
			<Badge v-else-if="col.key === 'status'" :tone="STATUS_TONE[row.status]">{{ t(`status.${row.status}`) }}</Badge>
			<span v-else-if="col.key === 'at'" class="tnum whitespace-nowrap text-muted">{{ formatDateTime(row.at, i18n.intl) }}</span>
			<template v-else>{{ row[col.key] }}</template>
		</template>
		<template #actions="{ row }">
			<Button variant="ghost" size="icon" :aria-label="t('action.edit')" @click="openEdit(row)"><Pencil class="size-4" aria-hidden="true" /></Button>
			<Button variant="ghost" size="icon" :aria-label="t('action.delete')" @click="ask(row)"><Trash2 class="size-4" aria-hidden="true" /></Button>
		</template>
	</DataTable>

	<Modal v-model:open="open" :title="editId ? t('orders.edit') : t('orders.add')">
		<form id="order-form" class="grid grid-cols-1 gap-4 sm:grid-cols-2" novalidate @submit.prevent="save">
			<template v-if="!editId">
				<Select v-model="form.bowl" :label="t('orders.f.bowl')" :options="bowlOptions" />
				<Input v-model="form.qty" :label="t('orders.f.qty')" type="number" min="1" max="20" :error="errors.qty" />
			</template>
			<Input v-model="form.table" :label="t('orders.f.table')" :error="errors.table" required />
			<Select v-model="form.type" :label="t('orders.f.type')" :options="typeOptions" />
			<Select v-model="form.noodle" :label="t('orders.f.noodle')" :options="noodleOptions" />
			<Select v-model="form.payment" :label="t('orders.f.payment')" :options="payOptions" />
			<Select v-model="form.status" :label="t('orders.f.status')" :options="statusOptions" />
			<Checkbox v-model="form.tetelan" :label="t('orders.f.tetelan')" class="self-end pb-2" />
		</form>
		<template #footer>
			<Button variant="secondary" @click="open = false">{{ t('action.cancel') }}</Button>
			<Button type="submit" form="order-form" variant="accent">{{ t('action.save') }}</Button>
		</template>
	</Modal>
	<ConfirmModal v-model:open="askDelete" :title="t('confirm.title')" :text="t('confirm.text', { name: target?.id ?? '' })" @confirm="doDelete" />
</template>
