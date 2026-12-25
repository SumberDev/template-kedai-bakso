/**
 * Scene hero: kartu pesanan kedai bakso di papan jepit kasir.
 * Satu subjek (kartu kertas lanskap dengan sudut yang sedikit terlipat) + papan jepit + bayangan keras offset.
 * Cetakan kartu digambar ke canvas 2D dari teks i18n yang dikirim lewat `data`.
 * Hanya file di folder ini yang boleh mengimpor 'three'.
 */
import {
	WebGLRenderer,
	Scene,
	PerspectiveCamera,
	Group,
	Mesh,
	PlaneGeometry,
	MeshStandardMaterial,
	MeshBasicMaterial,
	DirectionalLight,
	HemisphereLight,
	PMREMGenerator,
	CanvasTexture,
	SRGBColorSpace,
	ACESFilmicToneMapping,
	DoubleSide,
	Color,
	MathUtils
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const W = 5.0;
const H = 3.1;
const INK = '#2b1d14';
const RED = '#b23a22';

/** @param {CanvasRenderingContext2D} g @param {number} x @param {number} y @param {number} w @param {number} h @param {number} r */
function rr(g, x, y, w, h, r) {
	g.beginPath();
	g.moveTo(x + r, y);
	g.arcTo(x + w, y, x + w, y + h, r);
	g.arcTo(x + w, y + h, x, y + h, r);
	g.arcTo(x, y + h, x, y, r);
	g.arcTo(x, y, x + w, y, r);
	g.closePath();
}

/**
 * Cetakan kartu pesanan.
 * @param {HTMLCanvasElement} cv
 * @param {Record<string, any>} d
 */
function paint(cv, d) {
	const g = cv.getContext('2d');
	if (!g) return;
	const w = cv.width;
	const h = cv.height;
	const sans = "'Karla Variable', ui-sans-serif, system-ui, sans-serif";
	const serif = "'DM Serif Display', Georgia, serif";
	const pen = "'Segoe Print', 'Bradley Hand', 'Marker Felt', 'Comic Sans MS', cursive";
	g.fillStyle = '#f7efdc';
	g.fillRect(0, 0, w, h);
	// serat kertas
	g.globalAlpha = 0.05;
	g.fillStyle = INK;
	for (let i = 0; i < 700; i++) g.fillRect((i * 937) % w, (i * 619) % h, 2 + (i % 3), 1);
	g.globalAlpha = 1;

	const pad = 70;
	// kepala
	g.fillStyle = INK;
	g.font = `400 70px ${serif}`;
	g.textBaseline = 'alphabetic';
	g.fillText(d.brand ?? '', pad, 120);
	g.font = `800 24px ${sans}`;
	g.textAlign = 'right';
	g.fillText((d.title ?? '').toUpperCase(), w - pad, 70);
	g.font = `700 22px ${sans}`;
	g.fillStyle = '#6b5440';
	g.fillText(d.date ?? '', w - pad, 106);
	g.textAlign = 'left';
	g.fillStyle = INK;
	g.fillRect(pad, 146, w - pad * 2, 5);

	// nomor
	g.font = `800 22px ${sans}`;
	g.fillStyle = RED;
	g.fillText(d.no ?? '', pad, 190);

	// kepala tabel
	const top = 215;
	g.fillStyle = '#e9dcbe';
	g.fillRect(pad, top, w - pad * 2, 48);
	g.fillStyle = INK;
	g.font = `800 21px ${sans}`;
	g.fillText((d.colCode ?? '').toUpperCase(), pad + 66, top + 32);
	g.fillText((d.colItem ?? '').toUpperCase(), pad + 260, top + 32);
	g.textAlign = 'right';
	g.fillText((d.colPrice ?? '').toUpperCase(), w - pad - 20, top + 32);
	g.textAlign = 'left';

	const rows = d.rows ?? [];
	const rh = 74;
	rows.forEach((row, i) => {
		const y = top + 48 + i * rh;
		g.strokeStyle = 'rgba(43,29,20,.28)';
		g.lineWidth = 2;
		g.beginPath();
		g.moveTo(pad, y + rh);
		g.lineTo(w - pad, y + rh);
		g.stroke();
		// kotak centang
		g.strokeStyle = INK;
		g.lineWidth = 3.5;
		rr(g, pad + 8, y + 18, 38, 38, 6);
		g.stroke();
		if (row.on) {
			g.strokeStyle = RED;
			g.lineWidth = 7;
			g.lineCap = 'round';
			g.lineJoin = 'round';
			g.beginPath();
			g.moveTo(pad + 12, y + 38);
			g.lineTo(pad + 26, y + 54);
			g.lineTo(pad + 58, y + 6);
			g.stroke();
		}
		g.fillStyle = '#6b5440';
		g.font = `800 24px ${sans}`;
		g.fillText(row.code ?? '', pad + 66, y + 48);
		g.fillStyle = INK;
		g.font = `700 32px ${sans}`;
		g.fillText(row.name ?? '', pad + 260, y + 49);
		g.textAlign = 'right';
		g.font = `800 32px ${sans}`;
		g.fillText(row.price ?? '', w - pad - 20, y + 49);
		g.textAlign = 'left';
	});

	// total + catatan tulisan tangan
	const by = top + 48 + rows.length * rh + 52;
	g.fillStyle = INK;
	g.font = `800 22px ${sans}`;
	g.fillText((d.note ?? '').toUpperCase(), pad, by);
	g.fillStyle = '#2f5aa8';
	g.fillStyle = INK;
	g.font = `600 34px ${pen}`;
	g.fillText(d.noteValue ?? '', pad, by + 46);
	g.textAlign = 'right';
	g.font = `800 22px ${sans}`;
	g.fillText((d.total ?? '').toUpperCase(), w - pad - 20, by - 2);
	g.font = `400 62px ${serif}`;
	g.fillText(d.totalValue ?? '', w - pad - 20, by + 56);
	g.textAlign = 'left';

	// stempel
	g.save();
	g.translate(w * 0.5, by + 8);
	g.rotate(-0.2);
	g.strokeStyle = RED;
	g.fillStyle = RED;
	g.globalAlpha = 0.85;
	g.lineWidth = 6;
	rr(g, -118, -42, 236, 84, 12);
	g.stroke();
	g.font = `800 40px ${sans}`;
	g.textAlign = 'center';
	g.fillText((d.stamp ?? '').toUpperCase(), 0, 14);
	g.restore();

	// perforasi kiri
	g.fillStyle = '#d8c9a6';
	for (let i = 0; i < 16; i++) {
		g.beginPath();
		g.arc(26, 40 + i * 58, 8, 0, Math.PI * 2);
		g.fill();
	}
}

/** Gradasi sudut kertas terlipat dipakai sebagai bump halus lewat geometri, bukan tekstur. */
/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ context: WebGL2RenderingContext, width: number, height: number, dpr: number, colors: Record<string, number>, reducedMotion: boolean, data: Record<string, any> }} opts
 */
export default function createScene(canvas, { context, width, height, dpr, colors, data, software }) {
	const renderer = new WebGLRenderer({ canvas, context, antialias: true, alpha: true });
	renderer.setPixelRatio(dpr);
	renderer.setSize(width, height, false);
	renderer.setClearColor(0x000000, 0);
	renderer.toneMapping = ACESFilmicToneMapping;
	renderer.toneMappingExposure = 1.05;
	renderer.outputColorSpace = SRGBColorSpace;

	const scene = new Scene();
	const pmrem = new PMREMGenerator(renderer);
	// Renderer software: lewati pantulan lingkungan (mahal), cukup lampu.
	const envTex = software ? null : pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
	if (envTex) {
		scene.environment = envTex;
		scene.environmentIntensity = 0.55;
	}

	const camera = new PerspectiveCamera(28, width / Math.max(1, height), 0.1, 60);

	const root = new Group();
	scene.add(root);

	// papan jepit
	const boardMat = new MeshStandardMaterial({ color: colors.primary, roughness: 0.55, metalness: 0.05 });
	const board = new Mesh(new RoundedBoxGeometry(W + 0.5, H + 0.62, 0.12, 5, 0.1), boardMat);
	board.position.z = -0.08;
	root.add(board);

	const clipMat = new MeshStandardMaterial({ color: 0xc9c4bb, roughness: 0.28, metalness: 1 });
	const clip = new Mesh(new RoundedBoxGeometry(1.35, 0.42, 0.22, 4, 0.07), clipMat);
	clip.position.set(0, (H + 0.62) / 2 - 0.04, 0.04);
	root.add(clip);
	const clipBar = new Mesh(new RoundedBoxGeometry(1.0, 0.1, 0.3, 3, 0.04), clipMat);
	clipBar.position.set(0, (H + 0.62) / 2 - 0.22, 0.08);
	root.add(clipBar);

	// kartu
	const cv = document.createElement('canvas');
	cv.width = 1600;
	cv.height = Math.round((1600 * H) / W);
	paint(cv, data ?? {});
	const tex = new CanvasTexture(cv);
	tex.colorSpace = SRGBColorSpace;
	tex.anisotropy = 4;
	const cardGeo = new PlaneGeometry(W, H, 44, 28);
	const pos = cardGeo.attributes.position;
	for (let i = 0; i < pos.count; i++) {
		const x = pos.getX(i);
		const y = pos.getY(i);
		const u = x / W + 0.5;
		const v = y / H + 0.5;
		const t = MathUtils.clamp((u - 0.55) / 0.45, 0, 1) * MathUtils.clamp((0.45 - v) / 0.45, 0, 1);
		pos.setZ(i, 0.02 + 0.9 * t * t + 0.2 * Math.cos((u - 0.5) * Math.PI) + 0.035 * Math.sin(u * 3.1));
	}
	cardGeo.computeVertexNormals();
	const cardMat = new MeshStandardMaterial({ map: tex, roughness: 0.9, metalness: 0, side: DoubleSide });
	const card = new Mesh(cardGeo, cardMat);
	card.position.z = 0.0;
	root.add(card);

	// bayangan keras offset (bahasa bentuk template)
	const shadowMat = new MeshBasicMaterial({ color: colors.fg });
	const shadow = new Mesh(new RoundedBoxGeometry(W + 0.5, H + 0.62, 0.02, 3, 0.01), shadowMat);
	shadow.position.set(0.2, -0.2, -0.3);
	root.add(shadow);

	const key = new DirectionalLight(0xfff1dc, software ? 3 : 2.1);
	key.position.set(-3, 4, 7);
	scene.add(key);
	const fill = new HemisphereLight(0xfff6e8, 0x6b4a32, software ? 1.6 : 0.6);
	scene.add(fill);

	let px = 0;
	let py = 0;
	let tx = 0;
	let ty = 0;

	function fit(w, h) {
		camera.aspect = w / Math.max(1, h);
		camera.updateProjectionMatrix();
		const halfFov = MathUtils.degToRad(camera.fov / 2);
		const needW = W + 0.9;
		const needH = H + 1.3;
		const dW = needW / 2 / (Math.tan(halfFov) * camera.aspect);
		const dH = needH / 2 / Math.tan(halfFov);
		camera.position.set(0, 0, Math.max(dW, dH));
		camera.lookAt(0, 0, 0);
	}
	fit(width, height);

	return {
		/** @param {number} t detik */
		render(t) {
			px += (tx - px) * 0.06;
			py += (ty - py) * 0.06;
			root.rotation.y = -0.38 + px * 0.3 + Math.sin(t * 0.45) * 0.04;
			root.rotation.x = 0.14 + py * 0.14 + Math.cos(t * 0.38) * 0.02;
			renderer.render(scene, camera);
		},
		/** @param {number} w @param {number} h */
		resize(w, h) {
			renderer.setSize(w, h, false);
			fit(w, h);
		},
		/** @param {Record<string, number>} c */
		setColors(c) {
			boardMat.color = new Color(c.primary);
			shadowMat.color = new Color(c.fg);
		},
		/** @param {Record<string, any>} d */
		setData(d) {
			paint(cv, d);
			tex.needsUpdate = true;
		},
		/** @param {number} x -1..1 @param {number} y -1..1 */
		pointer(x, y) {
			tx = x;
			ty = y;
		},
		dispose() {
			scene.traverse((obj) => {
				const m = /** @type {any} */ (obj);
				m.geometry?.dispose?.();
			});
			tex.dispose();
			envTex?.dispose();
			pmrem.dispose();
			boardMat.dispose();
			clipMat.dispose();
			cardMat.dispose();
			shadowMat.dispose();
			renderer.dispose();
		}
	};
}
