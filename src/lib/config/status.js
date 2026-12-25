/** Peta status -> warna Badge. Label diambil dari i18n `status.<kode>`. */
/** @type {Record<string, 'neutral'|'primary'|'accent'|'success'|'warning'|'danger'|'info'>} */
export const STATUS_TONE = {
	queued: 'warning',
	cooking: 'accent',
	served: 'info',
	paid: 'success',
	cancelled: 'danger',
	ok: 'success',
	warn: 'warning',
	low: 'danger',
	out: 'danger',
	dp: 'warning',
	unpaid: 'danger',
	packing: 'warning',
	shipped: 'info',
	delivered: 'success',
	ground: 'warning',
	boiled: 'accent',
	chilled: 'info',
	frozen: 'neutral'
};
