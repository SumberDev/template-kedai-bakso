import { onBeforeUnmount, onMounted, ref } from 'vue';

/**
 * Menulis progres scroll 0..1 ke CSS var `--p` pada elemen akar (scrub).
 * Hanya aktif saat elemen dekat layar; reduced-motion = progres akhir statis.
 * @param {import('vue').Ref<HTMLElement | null>} el elemen tinggi (sticky di dalamnya)
 * @param {{ minWidth?: number, onProgress?: (p: number) => void }} [opts] di bawah minWidth progres dipaku 1 (tanpa scrub)
 */
export function useScrub(el, opts = {}) {
	const reduced = ref(false);
	const onProgress = opts.onProgress;
	let io = null;
	let raf = 0;
	let active = false;
	const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');

	const compute = () => {
		raf = 0;
		const node = el.value;
		if (!node) return;
		const narrow = opts.minWidth && window.innerWidth < opts.minWidth;
		if (reduced.value || narrow) {
			node.style.setProperty('--p', '1');
			return;
		}
		const r = node.getBoundingClientRect();
		const span = Math.max(1, r.height - window.innerHeight);
		const p = Math.min(1, Math.max(0, -r.top / span));
		node.style.setProperty('--p', p.toFixed(4));
		onProgress?.(p);
	};
	const onScroll = () => {
		if (!raf) raf = requestAnimationFrame(compute);
	};

	onMounted(() => {
		reduced.value = mqReduce.matches;
		compute();
		io = new IntersectionObserver(([e]) => {
			if (e.isIntersecting && !active) {
				active = true;
				window.addEventListener('scroll', onScroll, { passive: true });
				window.addEventListener('resize', onScroll, { passive: true });
				onScroll();
			} else if (!e.isIntersecting && active) {
				active = false;
				window.removeEventListener('scroll', onScroll);
				window.removeEventListener('resize', onScroll);
			}
		}, { rootMargin: '200px 0px' });
		if (el.value) io.observe(el.value);
	});
	onBeforeUnmount(() => {
		io?.disconnect();
		window.removeEventListener('scroll', onScroll);
		window.removeEventListener('resize', onScroll);
		cancelAnimationFrame(raf);
	});
	return { reduced };
}
