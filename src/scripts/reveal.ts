const SELECTOR = '[data-reveal]';

let revealObserver: IntersectionObserver | undefined;

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function reveal(element: HTMLElement) {
  element.classList.add('is-revealed');
  element.classList.remove('is-pending');
  revealObserver?.unobserve(element);
}

function bindReveal() {
  const nodes = [...document.querySelectorAll<HTMLElement>(SELECTOR)];
  if (nodes.length === 0) {
    return;
  }

  if (prefersReducedMotion() || typeof IntersectionObserver !== 'function') {
    nodes.forEach(reveal);
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) {
          continue;
        }

        reveal(entry.target);
      }
    },
    {
      threshold: 0.08,
      rootMargin: '0px 0px -6% 0px',
    },
  );

  const start = () => {
    const limit = window.innerHeight;

    for (const element of nodes) {
      const rect = element.getBoundingClientRect();
      if (rect.top < limit && rect.bottom > 0) {
        reveal(element);
        continue;
      }

      element.classList.add('is-pending');
      revealObserver?.observe(element);
    }
  };

  requestAnimationFrame(start);

  window.setTimeout(() => {
    document.querySelectorAll<HTMLElement>(`${SELECTOR}.is-pending`).forEach(reveal);
  }, 1800);
}

bindReveal();
