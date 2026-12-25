<script setup>
/** Saklar on/off. <Switch v-model="notif.email" :label="t('settings.notifEmail')" :description="t('...')" /> */
import { computed, useAttrs, useId } from 'vue';

defineOptions({ inheritAttrs: false });
const checked = defineModel({ type: Boolean, default: false });
const props = defineProps({
	label: { type: String, required: true },
	description: { type: String, default: undefined },
	id: { type: String, default: undefined }
});
const attrs = useAttrs();
const uid = useId();
const switchId = computed(() => props.id ?? uid);
const base = "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border-2 border-ink transition after:absolute after:-inset-2 after:content-['']";
const rest = computed(() => {
	const { class: _c, style: _s, ...other } = attrs;
	return other;
});
</script>

<template>
	<div :class="['flex items-start justify-between gap-4', attrs.class]" :style="attrs.style">
		<div class="min-w-0">
			<label :for="switchId" class="cat-label text-fg">{{ label }}</label>
			<p v-if="description" class="text-xs text-muted">{{ description }}</p>
		</div>
		<button
			:id="switchId"
			type="button"
			role="switch"
			:aria-checked="checked"
			:class="[base, checked ? 'bg-accent' : 'bg-surface-2']"
			v-bind="rest"
			@click="checked = !checked"
		>
			<span :class="['inline-block size-4 rounded-full bg-ink transition', checked ? 'translate-x-5.5' : 'translate-x-0.5']"></span>
		</button>
	</div>
</template>
