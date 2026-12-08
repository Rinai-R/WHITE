/**
 * Runs `cb` once window.swup exists. @swup/astro does not always dispatch
 * `swup:enable` before page scripts run, so poll briefly as a fallback.
 */
export function onSwupReady(cb: () => void): void {
	if (window.swup?.hooks) {
		cb();
		return;
	}
	let done = false;
	const run = () => {
		if (done || !window.swup?.hooks) return;
		done = true;
		clearInterval(timer);
		cb();
	};
	const timer = setInterval(run, 100);
	setTimeout(() => clearInterval(timer), 10000);
	document.addEventListener("swup:enable", run, { once: true });
}
