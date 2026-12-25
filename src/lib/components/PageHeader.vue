<script setup>
/** Judul halaman dashboard + aksi. <PageHeader :title="t('orders.title')" :description="t('orders.subtitle')"><template #actions>...</template></PageHeader> */
defineProps({
	title: { type: String, required: true },
	description: { type: String, default: undefined }
});
</script>

<template>
	<div class="mb-6 flex flex-col gap-4 border-b-2 border-ink pb-4 sm:flex-row sm:items-end sm:justify-between">
		<div class="min-w-0">
			<h1 class="text-3xl leading-tight text-fg sm:text-4xl">{{ title }}</h1>
			<p v-if="description" class="mt-1 text-sm text-muted">{{ description }}</p>
		</div>
		<div v-if="$slots.actions" class="flex flex-wrap items-center gap-2"><slot name="actions" /></div>
	</div>
</template>
