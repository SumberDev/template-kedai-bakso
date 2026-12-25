<script setup>
import { computed, reactive, ref } from 'vue';
import Button from '../../lib/components/Button.vue';
import Input from '../../lib/components/Input.vue';
import Select from '../../lib/components/Select.vue';
import Textarea from '../../lib/components/Textarea.vue';
import Modal from '../../lib/components/Modal.vue';
import { toast } from '../../lib/stores/toast.js';
import { t, tm } from '../../lib/i18n/index.js';

const hours = computed(() => tm('site.visit.hours'));
const steps = computed(() => tm('site.visit.steps'));
const form = reactive({ name: '', phone: '', kind: 'dine', date: '2026-12-27', time: '12.00', qty: 2, note: '' });
const errors = reactive({ name: '', phone: '', qty: '' });
const done = ref(false);
const kinds = computed(() => [
	{ value: 'dine', label: t('site.visit.kindDine') },
	{ value: 'take', label: t('site.visit.kindTake') },
	{ value: 'frozen', label: t('site.visit.kindFrozen') }
]);
const times = computed(() => ['11.00', '12.00', '13.00', '17.00', '18.00', '19.00', '20.00'].map((v) => ({ value: v, label: v })));

function submit() {
	errors.name = form.name.trim().length < 3 ? t('validation.name') : '';
	errors.phone = /^08\d{2}[- ]?\d{3,4}[- ]?\d{3,5}$/.test(form.phone.trim()) ? '' : t('validation.phone');
	errors.qty = Number(form.qty) >= 1 && Number(form.qty) <= 40 ? '' : t('validation.qty');
	if (errors.name || errors.phone || errors.qty) return;
	done.value = true;
	toast.success(t('site.visit.sent'));
}
</script>

<template>
	<section id="lokasi" class="border-b-2 border-ink" aria-labelledby="lokasi-title">
		<div class="cols-12 mx-auto max-w-[1200px] px-3 py-12 sm:px-4 md:py-16">
			<div class="relative grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-6">
				<div class="md:col-span-5">
					<p class="cat-label text-muted">{{ t('site.visit.page') }}</p>
					<h2 id="lokasi-title" class="mt-2 text-4xl leading-[0.98] sm:text-5xl">{{ t('site.visit.title1') }} <em class="text-primary">{{ t('site.visit.title2') }}</em></h2>
					<figure class="frame frame-hard m-0 mt-6 overflow-hidden">
						<svg viewBox="0 0 400 280" class="block h-auto w-full" role="img" :aria-label="t('site.visit.mapAlt')">
							<rect width="400" height="280" fill="var(--surface-2)" />
							<g stroke="var(--line)" stroke-width="1"><path d="M0 70h400M0 140h400M0 210h400M80 0v280M180 0v280M300 0v280" /></g>
							<g fill="none" stroke="var(--ink)" stroke-linecap="round">
								<path d="M0 150H400" stroke-width="18" opacity="0.18" /><path d="M0 150H400" stroke-width="2" stroke-dasharray="10 8" />
								<path d="M220 0V280" stroke-width="12" opacity="0.18" /><path d="M120 280L160 150" stroke-width="8" opacity="0.18" />
							</g>
							<rect x="236" y="168" width="64" height="40" rx="4" fill="var(--paper)" stroke="var(--ink)" stroke-width="2" opacity="0.9" />
							<rect x="40" y="40" width="90" height="50" rx="4" fill="var(--ok-soft)" stroke="var(--ink)" stroke-width="2" />
							<g class="fill-fg text-[11px] font-bold"><text x="44" y="108">{{ t('site.visit.mapMarket') }}</text><text x="8" y="144">{{ t('site.visit.mapStreet') }}</text><text x="226" y="22">{{ t('site.visit.mapCross') }}</text></g>
							<g transform="translate(200 120)"><path d="M0 0c-14-18-18-24-18-34a18 18 0 0 1 36 0c0 10-4 16-18 34Z" fill="var(--accent)" stroke="var(--ink)" stroke-width="3" /><circle cx="0" cy="-34" r="6" fill="var(--ink)" /></g>
							<g transform="translate(236 70)"><rect width="134" height="28" rx="6" fill="var(--paper)" stroke="var(--ink)" stroke-width="2" /><text x="8" y="19" font-size="12" font-weight="800" fill="oklch(0.24 0.035 50)">{{ t('site.visit.mapPin') }}</text></g>
						</svg>
					</figure>
					<address class="mt-4 not-italic">
						<p class="font-bold">{{ t('site.visit.address') }}</p>
						<p class="tnum text-muted">{{ t('site.visit.phone') }}</p>
						<p class="mt-1 text-sm text-muted">{{ t('site.visit.parking') }}</p>
					</address>
					<table class="mt-4 w-full text-sm">
						<caption class="cat-label pb-1 text-left text-muted">{{ t('site.visit.hoursTitle') }}</caption>
						<tbody>
							<tr v-for="h in hours" :key="h.d" class="border-t-2 border-ink"><th scope="row" class="py-2 text-left font-bold">{{ h.d }}</th><td class="tnum py-2 text-right">{{ h.h }}</td></tr>
						</tbody>
					</table>
				</div>

				<div id="pesan" class="scroll-mt-20 md:col-span-7">
					<form class="frame frame-hard ruled relative bg-paper p-4 text-[oklch(0.24_0.035_50)] sm:p-6" novalidate @submit.prevent="submit">
						<div class="flex items-start justify-between gap-3 border-b-2 border-[oklch(0.24_0.035_50)] pb-3">
							<div>
								<p class="cat-label text-[oklch(0.5_0.17_28)]">{{ t('site.visit.formNo') }}</p>
								<h3 class="text-3xl leading-none sm:text-4xl">{{ t('site.visit.formTitle') }}</h3>
							</div>
							<span class="hand -rotate-6 rounded border-2 border-[oklch(0.5_0.17_28)] px-2 py-1 text-xs text-[oklch(0.5_0.17_28)]">{{ t('site.visit.demo') }}</span>
						</div>
						<ol class="mt-3 grid grid-cols-1 gap-1 text-sm lg:grid-cols-3">
							<li v-for="s in steps" :key="s.k" class="flex gap-2"><b class="cat-label shrink-0 pt-0.5">{{ s.k }}</b><span>{{ s.v }}</span></li>
						</ol>
						<div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
							<Input v-model="form.name" :label="t('site.visit.fName')" autocomplete="name" :error="errors.name" required />
							<Input v-model="form.phone" :label="t('site.visit.fPhone')" type="tel" autocomplete="tel" inputmode="tel" :placeholder="t('site.visit.phoneEx')" :error="errors.phone" required />
							<Select v-model="form.kind" :label="t('site.visit.fKind')" :options="kinds" />
							<Input v-model="form.qty" :label="t('site.visit.fQty')" type="number" min="1" max="40" :error="errors.qty" />
							<Input v-model="form.date" :label="t('site.visit.fDate')" type="date" />
							<Select v-model="form.time" :label="t('site.visit.fTime')" :options="times" />
							<Textarea v-model="form.note" class="sm:col-span-2" :label="t('site.visit.fNote')" rows="2" :placeholder="t('site.visit.noteEx')" />
						</div>
						<div class="mt-5 flex flex-wrap items-center gap-3">
							<Button type="submit" variant="accent" size="lg" class="!text-[oklch(0.24_0.035_50)]">{{ t('site.visit.submit') }}</Button>
							<p class="text-sm">{{ t('site.visit.small') }}</p>
						</div>
					</form>
				</div>
			</div>
		</div>
		<Modal v-model:open="done" :title="t('site.visit.doneTitle')" size="sm">
			<p>{{ t('site.visit.doneText', { name: form.name, qty: form.qty, date: form.date, time: form.time }) }}</p>
			<template #footer><Button variant="accent" @click="done = false">{{ t('site.visit.doneOk') }}</Button></template>
		</Modal>
	</section>
</template>
