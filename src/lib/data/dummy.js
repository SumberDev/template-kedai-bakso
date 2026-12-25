/**
 * Generator data dummy DETERMINISTIK (seeded) untuk kedai bakso. Hasil selalu sama di setiap muat halaman.
 *
 *   const rng = createRng(42);
 *   rng.pick(['a', 'b']); rng.int(1, 10); rng.float(0, 1); rng.bool(0.3);
 *   const customers = makeCustomers(48, 7);
 */

/** Tanggal acuan data dummy (bukan new Date(), supaya deterministik). */
export const REF_DATE = new Date('2026-12-24T09:00:00+07:00');

/** @param {number} seed */
export function createRng(seed = 1) {
	let a = seed >>> 0 || 1;
	/** mulberry32 */
	const next = () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
	const rng = {
		next,
		/** @param {number} min @param {number} max inklusif */
		int: (min, max) => Math.floor(next() * (max - min + 1)) + min,
		/** @param {number} min @param {number} max */
		float: (min, max) => next() * (max - min) + min,
		/** @param {number} [p] */
		bool: (p = 0.5) => next() < p,
		/** @template T @param {readonly T[]} arr @returns {T} */
		pick: (arr) => arr[Math.floor(next() * arr.length)],
		/** @template T @param {readonly T[]} arr @param {number[]} weights @returns {T} */
		weighted: (arr, weights) => {
			const total = weights.reduce((s, w) => s + w, 0);
			let r = next() * total;
			for (let i = 0; i < arr.length; i++) {
				r -= weights[i];
				if (r <= 0) return arr[i];
			}
			return arr[arr.length - 1];
		},
		/** Bilangan bulat dibulatkan ke kelipatan `step`. @param {number} min @param {number} max @param {number} step */
		money: (min, max, step = 500) => Math.round(rng.float(min, max) / step) * step,
		/** Tanggal acak `daysBack` hari ke belakang dari REF_DATE. @param {number} daysBack */
		pastDate: (daysBack = 90) =>
			new Date(REF_DATE.getTime() - rng.float(0, daysBack) * 86400000),
		/** @param {number} len */
		digits: (len) => Array.from({ length: len }, () => Math.floor(next() * 10)).join('')
	};
	return rng;
}


export const FIRST_NAMES = [
	'Budi', 'Siti', 'Agus', 'Dewi', 'Rizky', 'Putri', 'Andi', 'Wulan', 'Fajar', 'Ayu', 'Hendra', 'Ratna', 'Dimas',
	'Intan', 'Yusuf', 'Nurul', 'Bayu', 'Lestari', 'Eko', 'Rina', 'Teguh', 'Maya', 'Arif', 'Sri', 'Galih', 'Anisa',
	'Rudi', 'Fitri', 'Hadi', 'Kartika'
];
export const LAST_NAMES = [
	'Santoso', 'Rahayu', 'Wijaya', 'Kusuma', 'Pratama', 'Saputra', 'Hidayat', 'Lestari', 'Nugroho', 'Setiawan',
	'Wibowo', 'Purnomo', 'Utami', 'Susanto', 'Handayani', 'Prasetyo', 'Widodo', 'Mulyani', 'Haryanto', 'Suryani'
];
const STREETS = [
	'Jl. Slamet Riyadi', 'Jl. Dr. Rajiman', 'Jl. Kapten Mulyadi', 'Jl. Yos Sudarso', 'Jl. Ahmad Yani', 'Jl. Veteran',
	'Jl. Adi Sucipto', 'Jl. Honggowongso', 'Jl. Gajah Mada', 'Jl. Monginsidi'
];
const AREAS = ['Laweyan', 'Banjarsari', 'Serengan', 'Jebres', 'Pasar Kliwon', 'Kartasura', 'Sukoharjo', 'Karanganyar'];

/** @param {ReturnType<typeof createRng>} rng */
export function person(rng) {
	const first = rng.pick(FIRST_NAMES);
	const last = rng.pick(LAST_NAMES);
	return {
		name: `${first} ${last}`,
		phone: `08${rng.pick(['12', '13', '21', '52', '57', '77', '81', '95'])}-${rng.digits(4)}-${rng.digits(4)}`,
		area: rng.pick(AREAS),
		address: `${rng.pick(STREETS)} No. ${rng.int(1, 120)}, ${rng.pick(AREAS)}`
	};
}

/** @param {number} n @param {string} prefix @param {number} width */
export function code(n, prefix, width = 4) {
	return `${prefix}-${String(n).padStart(width, '0')}`;
}

/** Nomor part mangkuk, sama dengan daftar menu di landing. */
export const BOWLS = [
	{ code: 'BS-01', name: 'Bakso Halus', price: 18000, cost: 7400 },
	{ code: 'BS-02', name: 'Bakso Urat', price: 22000, cost: 9600 },
	{ code: 'BS-03', name: 'Bakso Telur', price: 24000, cost: 10300 },
	{ code: 'BS-04', name: 'Bakso Komplit', price: 28000, cost: 12400 },
	{ code: 'BS-05', name: 'Bakso Tetelan', price: 30000, cost: 14100 }
];
export const NOODLES = ['mie', 'bihun', 'kwetiau', 'campur'];
export const PAYMENTS = ['tunai', 'qris', 'transfer'];
export const ORDER_STATUSES = ['queued', 'cooking', 'served', 'paid', 'cancelled'];

/** Pesanan kasir. @param {number} count @param {number} [seed] */
export function makeOrders(count = 64, seed = 23) {
	const rng = createRng(seed);
	return Array.from({ length: count }, (_, i) => {
		const n = rng.int(1, 3);
		const lines = Array.from({ length: n }, () => ({ bowl: rng.weighted(BOWLS, [3, 5, 2, 3, 1]), qty: rng.int(1, 3) }));
		const tetelan = rng.bool(0.3);
		const drinks = rng.int(0, 3);
		const total =
			lines.reduce((s, l) => s + l.bowl.price * l.qty, 0) + (tetelan ? 8000 : 0) + drinks * 5000;
		const age = i * rng.float(6, 14);
		const status = i < 3 ? 'queued' : i < 6 ? 'cooking' : i < 8 ? 'served' : rng.weighted(['paid', 'cancelled', 'served'], [20, 1, 1]);
		return {
			id: code(count - i, 'PS'),
			table: rng.bool(0.68) ? `M${rng.int(1, 14)}` : 'BKS',
			type: rng.bool(0.68) ? 'dine' : 'takeaway',
			items: lines.map((l) => `${l.qty}x ${l.bowl.name.replace('Bakso ', '')}`).join(', '),
			noodle: rng.pick(NOODLES),
			tetelan,
			total,
			payment: rng.weighted(PAYMENTS, [4, 5, 1]),
			status,
			at: new Date(REF_DATE.getTime() + 3 * 3600000 - age * 60000).toISOString()
		};
	});
}

export const BATCH_KINDS = ['halus', 'urat', 'telur'];
export const BATCH_STATUS = ['ground', 'boiled', 'chilled', 'frozen'];
/** Batch produksi pentol. @param {number} days @param {number} [seed] */
export function makeBatches(days = 12, seed = 31) {
	const rng = createRng(seed);
	const out = [];
	let n = 1;
	for (let d = days - 1; d >= 0; d--) {
		for (const kind of BATCH_KINDS) {
			const kg = kind === 'halus' ? rng.int(14, 20) : kind === 'urat' ? rng.int(10, 15) : rng.int(5, 9);
			const per = kind === 'halus' ? 26 : kind === 'urat' ? 22 : 12;
			const pieces = kg * per;
			const sold = Math.round(pieces * rng.float(0.74, 0.96));
			out.push({
				id: code(n++, 'BT'),
				date: new Date(REF_DATE.getTime() - d * 86400000).toISOString(),
				kind,
				beef: kg,
				pieces,
				sold,
				frozen: Math.max(0, pieces - sold - rng.int(0, 12)),
				status: d === 0 ? rng.pick(['ground', 'boiled']) : d === 1 ? 'chilled' : 'frozen'
			});
		}
	}
	return out.reverse();
}

const STOCK_ITEMS = [
	['Daging sandung lamur', 'kg', 60, 8.4, 118000, 'Pak Kuncoro (RPH Jebres)'],
	['Daging has luar', 'kg', 45, 22, 132000, 'Pak Kuncoro (RPH Jebres)'],
	['Tetelan sapi', 'kg', 30, 12, 62000, 'Pak Kuncoro (RPH Jebres)'],
	['Tulang kaldu sapi', 'kg', 80, 34, 24000, 'Bu Sri (Pasar Legi)'],
	['Tepung tapioka', 'kg', 100, 62, 14500, 'Toko Sumber Rejeki'],
	['Tepung sagu', 'kg', 40, 9, 16000, 'Toko Sumber Rejeki'],
	['Es batu balok', 'balok', 24, 14, 11000, 'Pabrik Es Mojosongo'],
	['Bawang putih', 'kg', 15, 3.2, 38000, 'Bu Sri (Pasar Legi)'],
	['Bawang goreng', 'kg', 12, 6.5, 72000, 'Bu Parmi'],
	['Merica bubuk', 'kg', 4, 1.6, 145000, 'Toko Sumber Rejeki'],
	['Garam beryodium', 'kg', 20, 11, 8000, 'Toko Sumber Rejeki'],
	['Mie kuning basah', 'kg', 60, 28, 16000, 'Mie Lancar Jaya'],
	['Bihun jagung', 'kg', 25, 7, 28000, 'Mie Lancar Jaya'],
	['Kwetiau basah', 'kg', 18, 10, 19000, 'Mie Lancar Jaya'],
	['Sawi hijau', 'kg', 20, 5, 12000, 'Bu Sri (Pasar Legi)'],
	['Seledri', 'kg', 6, 1.2, 30000, 'Bu Sri (Pasar Legi)'],
	['Tahu putih', 'papan', 20, 13, 14000, 'Pak Darmin'],
	['Telur ayam', 'kg', 25, 9, 29000, 'Peternakan Mulyo'],
	['Cabai rawit', 'kg', 12, 2.4, 65000, 'Bu Sri (Pasar Legi)'],
	['Kecap manis', 'liter', 20, 12, 24000, 'Toko Sumber Rejeki'],
	['Saus sambal botol', 'botol', 30, 21, 13500, 'Toko Sumber Rejeki'],
	['Minyak goreng', 'liter', 50, 31, 18500, 'Toko Sumber Rejeki'],
	['Gas LPG 3 kg', 'tabung', 12, 8, 21000, 'Agen Gas Laweyan'],
	['Kerupuk putih', 'bal', 15, 6, 32000, 'Bu Parmi'],
	['Plastik kuah 1 liter', 'pak', 30, 4, 22000, 'Toko Plastik Kita'],
	['Kantong kresek', 'pak', 25, 17, 15000, 'Toko Plastik Kita'],
	['Kemasan vakum bakso', 'pak', 40, 26, 48000, 'Toko Plastik Kita'],
	['Teh celup', 'kotak', 18, 9, 19500, 'Toko Sumber Rejeki'],
	['Gula pasir', 'kg', 35, 14, 17500, 'Toko Sumber Rejeki']
];
/** Stok bahan. @param {number} [seed] */
export function makeStock(seed = 41) {
	const rng = createRng(seed);
	return STOCK_ITEMS.map(([name, unit, qty0, min, price, supplier], i) => {
		const qty = [3, 8, 14, 24].includes(i) ? Math.round(min * 0.5 * 10) / 10 : [5, 17, 20].includes(i) ? Math.round(min * 0.85 * 10) / 10 : i === 10 ? 0 : qty0;
		return {
		id: code(i + 1, 'BHN', 3),
		name,
		unit,
		min,
		qty,
		price,
		supplier,
		restock: new Date(REF_DATE.getTime() - rng.int(0, 9) * 86400000).toISOString(),
		status: qty <= 0 ? 'out' : qty < min * 0.6 ? 'low' : qty < min ? 'warn' : 'ok'
		};
	});
}

export const FROZEN_STATUS = ['paid', 'dp', 'unpaid'];
export const FROZEN_FLOW = ['packing', 'shipped', 'delivered'];
/** Pesanan bakso beku. @param {number} count @param {number} [seed] */
export function makeFrozenOrders(count = 30, seed = 53) {
	const rng = createRng(seed);
	return Array.from({ length: count }, (_, i) => {
		const p = person(rng);
		const kg = rng.weighted([1, 2, 3, 5, 10, 20], [4, 4, 3, 3, 2, 1]);
		const kind = rng.weighted(['halus', 'urat', 'campur'], [4, 4, 3]);
		const perKg = kind === 'halus' ? 85000 : kind === 'urat' ? 95000 : 90000;
		const reseller = kg >= 5;
		const total = Math.round((kg * perKg * (reseller ? 0.92 : 1)) / 500) * 500;
		return {
			id: code(count - i, 'BKU', 3),
			customer: p.name,
			phone: p.phone,
			address: p.address,
			kind,
			buyer: reseller ? 'reseller' : 'home',
			kg,
			total,
			ship: new Date(REF_DATE.getTime() + (i < 8 ? i - 2 : rng.int(-12, -1)) * 86400000).toISOString(),
			pay: rng.weighted(FROZEN_STATUS, [6, 2, 2]),
			flow: i < 6 ? 'packing' : i < 9 ? 'shipped' : 'delivered'
		};
	});
}

/** Laporan harian. @param {number} days @param {number} [seed] */
export function makeDaily(days = 30, seed = 67) {
	const rng = createRng(seed);
	return Array.from({ length: days }, (_, k) => {
		const d = days - 1 - k;
		const date = new Date(REF_DATE.getTime() - d * 86400000);
		const dow = (date.getUTCDay() + 6) % 7; // Sen=0
		const base = dow >= 5 ? 1.35 : dow === 4 ? 1.1 : 1;
		const bowls = Math.round(rng.int(210, 290) * base);
		const avg = rng.int(21000, 25500);
		const revenue = Math.round((bowls * avg) / 1000) * 1000;
		const cost = Math.round((revenue * rng.float(0.39, 0.46)) / 1000) * 1000;
		return {
			id: code(k + 1, 'LP'),
			date: date.toISOString(),
			bowls,
			revenue,
			cost,
			costPerBowl: Math.round(cost / bowls / 50) * 50,
			margin: (revenue - cost) / revenue,
			top: rng.weighted(BOWLS, [2, 5, 3, 3, 1]).name
		};
	});
}
