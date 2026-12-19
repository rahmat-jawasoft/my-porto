/** Svelte action: fade an element in the first time it enters the viewport. */
export function reveal(node: HTMLElement) {
	if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	node.setAttribute('data-reveal', '');

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					node.setAttribute('data-visible', '');
					observer.unobserve(node);
				}
			}
		},
		{ threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
	);

	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		}
	};
}
