<script setup>
/** <Badge tone="success">{{ t('status.paid') }}</Badge> */
defineProps({
	/** @type {import('vue').PropType<'neutral'|'primary'|'accent'|'success'|'warning'|'danger'|'info'>} */
	tone: { type: String, default: 'neutral' },
	dot: { type: Boolean, default: false }
});

const tones = {
	neutral: 'bg-surface-2 text-fg',
	primary: 'bg-primary-soft text-primary-soft-fg',
	accent: 'bg-accent text-accent-fg',
	success: 'bg-ok-soft text-ok',
	warning: 'bg-warn-soft text-warn',
	danger: 'bg-bad-soft text-bad',
	info: 'bg-info-soft text-info'
};
</script>

<template>
	<span
		:class="[
			'inline-flex items-center gap-1.5 rounded-[6px] border border-current/40 px-2 py-0.5 text-[0.72rem] font-bold tracking-wide whitespace-nowrap uppercase',
			tones[tone] ?? tones.neutral
		]"
	>
		<span v-if="dot" class="size-1.5 rounded-full bg-current" aria-hidden="true"></span>
		<slot />
	</span>
</template>
