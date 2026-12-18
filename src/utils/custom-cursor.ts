/**
 * custom-cursor.ts — azuma2 像素风动态光标（雪碧图逐帧动画）
 *
 * 光标雪碧图在 public/assets/images/cursor/（*-sheet.png，每帧 60×60），
 * main.css 中通过 CSS steps() 动画逐帧播放；本模块负责：
 * - 在 <html> 上切换 ff-cursor-on 类来启用/禁用自定义光标；
 * - 创建单个 .ff-cursor 元素跟随鼠标（transform 定位，零布局读取）；
 * - 根据悬停/输入目标切换 is-hover / is-editing 状态（切换雪碧图）。
 * 开关：localStorage["uttu-cursor"]（沿用旧键保住用户已存偏好），
 *       显示设置面板可调（监听 "uttu-cursor-change" 事件实时生效）。
 * 降级：pointer: coarse / prefers-reduced-motion 禁用回系统光标。
 * 生命周期：astro:page-load 幂等重挂（Swup 换页后重算状态），
 *           astro:before-swap 清除目标态（悬停/输入态对应的 DOM 即将被替换）。
 */

const STORAGE_KEY = "uttu-cursor";
const HOST_ID = "ff-cursor";

const EDITABLE_SEL =
	'input, textarea, select, [contenteditable]:not([contenteditable="false"])';
const INTERACTIVE_SEL = [
	"a[href]",
	"button",
	"summary",
	"label",
	"[onclick]",
	'[role="button"]',
	'[role="link"]',
	'[role="tab"]',
	'[role="menuitem"]',
	'[role="option"]',
	'[role="checkbox"]',
	'[role="switch"]',
	'[role="radio"]',
	'[role="slider"]',
].join(",");

interface CustomCursorApi {
	sync(): void;
}

type CustomCursorWindow = Window & {
	__ffCursorInit?: boolean;
	__ffCursor?: CustomCursorApi;
};

let host: HTMLElement | null = null;
let enabled = false;
let armed = false;
let inView = true;
let lastTarget: EventTarget | null = null;

function pointerFine(): boolean {
	return window.matchMedia("(pointer: fine)").matches;
}

function reducedMotion(): boolean {
	return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function storedEnabled(): boolean {
	try {
		return localStorage.getItem(STORAGE_KEY) !== "off";
	} catch {
		return true;
	}
}

function shouldEnable(): boolean {
	return pointerFine() && !reducedMotion() && storedEnabled();
}

function ensureHost(): HTMLElement {
	if (host?.isConnected) return host;
	const existing = document.getElementById(HOST_ID);
	if (existing) {
		host = existing;
	} else {
		host = document.createElement("div");
		host.id = HOST_ID;
		host.className = "ff-cursor";
		host.setAttribute("aria-hidden", "true");
		host.innerHTML = '<i class="ff-cursor-sprite"></i>';
		document.body.appendChild(host);
	}
	return host;
}

function place(x: number, y: number): void {
	if (!host) return;
	// 60×60 光标，热点偏移用 translate(-hotspot) 在 CSS 里处理；此处仅追鼠标
	host.style.transform = `translate3d(${x}px,${y}px,0)`;
}

function updateVisibility(): void {
	host?.classList.toggle("is-shown", enabled && armed && inView);
}

function resetTargetState(): void {
	lastTarget = null;
	host?.classList.remove("is-hover", "is-editing");
}

function applyTargetState(target: EventTarget | null): void {
	if (!host) return;
	const el = target instanceof Element ? target : null;
	const editable = el?.closest(EDITABLE_SEL) ?? null;
	const interactive = editable ? null : (el?.closest(INTERACTIVE_SEL) ?? null);
	// 文本光标出现在两种场景：可编辑控件（input 等）或含可选中文本的元素（段落、标题等）
	const textSelectable = editable !== null || (interactive === null && hasSelectableText(el));
	host.classList.toggle("is-editing", textSelectable);
	host.classList.toggle("is-hover", interactive !== null);
}

/** 判断元素自身（或近处祖先）是否直接包含非空白文本节点，即"可选中的正文" */
function hasSelectableText(el: Element | null): boolean {
	let current: Element | null = el;
	for (let depth = 0; depth < 3 && current; depth++) {
		for (const node of current.childNodes) {
			if (node.nodeType === Node.TEXT_NODE && node.textContent?.trim()) {
				return true;
			}
		}
		current = current.parentElement;
	}
	return false;
}

function sync(): void {
	const wasEnabled = enabled;
	enabled = shouldEnable();
	document.documentElement.classList.toggle("ff-cursor-on", enabled);
	if (!enabled) {
		armed = false;
		if (host) host.style.display = "none";
		resetTargetState();
	} else {
		ensureHost().style.display = "";
		if (!wasEnabled) {
			armed = false;
			resetTargetState();
		}
	}
	updateVisibility();
}

function init(): void {
	const win = window as CustomCursorWindow;
	if (win.__ffCursorInit) {
		win.__ffCursor?.sync();
		return;
	}
	win.__ffCursorInit = true;

	const onMove = (e: PointerEvent) => {
		if (!enabled || e.pointerType === "touch") return;
		place(e.clientX, e.clientY);
		if (e.target !== lastTarget) {
			lastTarget = e.target;
			applyTargetState(e.target);
		}
		if (!armed) {
			armed = true;
			updateVisibility();
		}
	};

	const onLeave = () => {
		inView = false;
		updateVisibility();
	};
	const onEnter = () => {
		inView = true;
		updateVisibility();
	};

	const onPageLoad = () => {
		resetTargetState();
		sync();
	};
	const onBeforeSwap = () => {
		resetTargetState();
	};

	window.addEventListener("pointermove", onMove, { passive: true });
	document.documentElement.addEventListener("pointerleave", onLeave);
	document.documentElement.addEventListener("pointerenter", onEnter);
	window.addEventListener("uttu-cursor-change", sync);
	window.matchMedia("(pointer: fine)").addEventListener("change", sync);
	window
		.matchMedia("(prefers-reduced-motion: reduce)")
		.addEventListener("change", sync);
	document.addEventListener("astro:page-load", onPageLoad);
	document.addEventListener("astro:before-swap", onBeforeSwap);

	sync();

	win.__ffCursor = { sync };
}

/** 由 layout-init.initLayout() 调用（内部自带幂等守卫） */
export function initCustomCursor(): void {
	init();
}
