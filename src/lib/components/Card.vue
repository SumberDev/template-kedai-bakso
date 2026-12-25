<script setup>
/**
 * Kartu konten. title/description berupa teks yang sudah diterjemahkan.
 * <Card :title="t('x')" :description="t('y')"><template #actions>...</template> isi </Card>
 */
defineProps({
	title: { type: String, default: undefined },
	description: { type: String, default: undefined },
	padded: { type: Boolean, default: true }
});
</script>

<template>
	<section class="min-w-0 frame frame-hard">
		<header
			v-if="title || $slots.actions"
			:class="['flex flex-wrap items-start justify-between gap-3 border-b-2 border-ink px-4 py-3', '']"
		>
			<div class="min-w-0">
				<h2 v-if="title" class="cat-label text-fg">{{ title }}</h2>
				<p v-if="description" class="mt-0.5 text-xs text-muted">{{ description }}</p>
			</div>
			<div v-if="$slots.actions" class="flex shrink-0 items-center gap-2"><slot name="actions" /></div>
		</header>
		<div :class="padded ? 'p-4' : ''">
			<slot />
		</div>
	</section>
</template>
