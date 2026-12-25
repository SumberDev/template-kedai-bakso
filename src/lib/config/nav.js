/**
 * Menu sidebar dashboard. `label` = KUNCI i18n. `href` tanpa base path.
 * Tiap item punya nomor part (penanda callout) seperti katalog.
 */
/** @typedef {{ href: string, label: string, no: string }} NavItem */

/** @type {NavItem[]} */
export const NAV = [
	{ href: '/dashboard', label: 'nav.dashboard', no: '00' },
	{ href: '/dashboard/pesanan', label: 'nav.orders', no: '01' },
	{ href: '/dashboard/produksi-pentol', label: 'nav.production', no: '02' },
	{ href: '/dashboard/stok-bahan', label: 'nav.stock', no: '03' },
	{ href: '/dashboard/pesanan-frozen', label: 'nav.frozen', no: '04' },
	{ href: '/dashboard/laporan', label: 'nav.reports', no: '05' }
];

/** Peta href -> kunci label, dipakai breadcrumb. */
export const NAV_LABELS = Object.fromEntries(NAV.map((i) => [i.href, i.label]));
