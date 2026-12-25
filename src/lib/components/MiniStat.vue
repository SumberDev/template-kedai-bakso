<script setup>
/** Sel ringkasan kecil di strip atas halaman manajemen: label, isi (slot) dan nilai. */
defineProps({ label: { type: String, required: true }, value: { type: String, default: undefined }, sub: { type: String, default: undefined } });
</script>

<template>
	<div class="frame min-w-0 p-3">
		<p class="cat-label text-muted">{{ label }}</p>
		<p v-if="value" class="tnum mt-1 font-display text-3xl leading-none">{{ value }}</p>
		<p v-if="sub" class="tnum mt-1 text-xs text-muted">{{ sub }}</p>
		<div v-if="$slots.default" class="mt-2"><slot /></div>
	</div>
</template>
