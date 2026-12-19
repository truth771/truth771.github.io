import * as React from 'react';

// Fades content blocks in as they scroll into view (styles: .fade-in in index.css).
// Each block is revealed once and then stays visible.
export default function useScrollFade(selector = '.hero__text, .section-title, .hover-paper') {
  // useLayoutEffect: tag elements before the first paint, so they don't flash visible, then hide, then fade in.
  React.useLayoutEffect(() => {
    const targets = Array.from(document.querySelectorAll(selector));
    targets.forEach((el) => el.classList.add('fade-in'));
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.15 },
    );
    targets.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      targets.forEach((el) => el.classList.remove('fade-in', 'is-visible'));
    };
  }, [selector]);
}
