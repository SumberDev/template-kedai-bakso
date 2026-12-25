<script setup>
import Modal from './Modal.vue';
import Button from './Button.vue';
import { t } from '../i18n/index.js';

const open = defineModel('open', { type: Boolean, default: false });
defineProps({ title: { type: String, required: true }, text: { type: String, required: true } });
const emit = defineEmits(['confirm']);
</script>

<template>
	<Modal v-model:open="open" :title="title" size="sm">
		<p>{{ text }}</p>
		<template #footer>
			<Button variant="secondary" @click="open = false">{{ t('action.cancel') }}</Button>
			<Button
				variant="danger"
				@click="
					emit('confirm');
					open = false;
				"
				>{{ t('action.delete') }}</Button
			>
		</template>
	</Modal>
</template>
