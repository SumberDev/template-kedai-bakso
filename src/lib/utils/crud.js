import { ref } from 'vue';

/**
 * State CRUD lokal untuk halaman demo.
 * @template {{ id: string }} T
 * @param {T[]} initial
 * @param {string} prefix awalan id baru
 */
export function useCrud(initial, prefix) {
	const rows = ref(/** @type {T[]} */ ([...initial]));
	let seq = initial.length + 1;
	return {
		rows,
		/** @param {Omit<T, 'id'>} data */
		add(data) {
			const id = `${prefix}-${String(seq++).padStart(prefix === 'BHN' ? 3 : 4, '0')}`;
			rows.value = [/** @type {T} */ ({ id, ...data }), ...rows.value];
		},
		/** @param {string} id @param {Partial<T>} data */
		update(id, data) {
			rows.value = rows.value.map((r) => (r.id === id ? { ...r, ...data } : r));
		},
		/** @param {string} id */
		remove(id) {
			rows.value = rows.value.filter((r) => r.id !== id);
		}
	};
}
