import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

const elements = (root: Element, selector: string) =>
  Array.from(root.querySelectorAll<HTMLElement>(selector));

function sequence(trigger: Element) {
  const timeline = gsap.timeline({
    defaults: { duration: 0.8, ease: 'power3.out' },
    scrollTrigger: { trigger, start: 'top 89%', toggleActions: 'play none none none' },
  });
  // Keyboard navigation must never land on an obscured control.
  const finish = () => timeline.progress(1);
  trigger.addEventListener('focusin', finish, { once: true });
  gsap.context(() => () => trigger.removeEventListener('focusin', finish));
  return timeline;
}

function titleReveal(title: HTMLElement, timeline: gsap.core.Timeline, time = 0) {
  const split = SplitText.create(title, {
    type: 'words',
    tag: 'span',
    mask: 'words',
    aria: 'auto',
  });
  timeline.from(
    split.words,
    {
      yPercent: 115,
      rotation: 5,
      transformOrigin: 'left bottom',
      duration: 0.84,
      stagger: 0.065,
      ease: 'power4.out',
      onComplete: () => split.revert(),
    },
    time
  );
}

function depth(image: HTMLElement, trigger: Element) {
  gsap.fromTo(
    image,
    { yPercent: -3.5, scale: 1.09 },
    {
      yPercent: 3.5,
      scale: 1.09,
      ease: 'none',
      scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
    }
  );
}

function heroScroll(root: HTMLElement) {
  // Keep the server-rendered hero still until the user scrolls past its top.
  const hero = root.querySelector('[data-hero]');
  const image = hero?.querySelector('img');
  if (!hero || !image) return;
  gsap.to(image, {
    yPercent: 6,
    scale: 1.06,
    ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
  });
}

function clinic(root: HTMLElement) {
  for (const block of elements(root, '[data-stat]')) {
    const timeline = sequence(block);
    const value = block.querySelector<HTMLElement>('[data-number]')!;
    const number = Number(value.textContent);
    timeline
      .from(block, {
        y: 48,
        rotation: -6,
        transformOrigin: '35% 100%',
        ease: 'back.out(1.45)',
        scale: 0.75,
        opacity: 0,
      })
      .from(
        block.querySelector('path'),
        { scale: 0.7, rotation: 12, transformOrigin: '50% 50%' },
        0
      )
      .from(
        value,
        {
          textContent: 0,
          snap: { textContent: 1 },
          duration: 1.3,
          ease: 'power2.out',
          onComplete: () => {
            value.textContent = String(number);
          },
        },
        0.09
      );
  }
  for (const card of elements(root, '[data-clinic-card]')) {
    sequence(card)
      .from(card, { scale: 0.82, rotation: -7, opacity: 0 })
      .from(elements(card, 'image'), { y: 48, opacity: 0, stagger: 0.1 }, 0.15)
      .from(card.querySelector('span'), { rotation: -75, scale: 0, ease: 'back.out(1.6)' }, 0.48);
  }
  for (const paragraph of elements(root, '[data-paragraph]')) {
    sequence(paragraph).from(paragraph, { y: 28, opacity: 0, clipPath: 'inset(0 0 55% 0)' });
  }
  for (const block of elements(root, '[data-copy]')) {
    sequence(block).from(block.children, {
      y: 30,
      opacity: 0,
      stagger: 0.11,
      clearProps: 'transform,opacity',
    });
  }
}

function sections(root: HTMLElement) {
  for (const heading of elements(root, '[data-heading]')) {
    const timeline = sequence(heading);
    titleReveal(heading, timeline);
    const label = heading.parentElement?.querySelector(':scope > span');
    if (label)
      timeline.from(label, { x: 14, opacity: 0, clipPath: 'inset(0 100% 0 0 round 20px)' }, 0.1);
  }
  for (const row of elements(root, '[data-band]')) {
    const direction = row.dataset.band === 'image-left' ? 1 : -1;
    const image = row.querySelector('img')!;
    sequence(row)
      .from(row, {
        clipPath: direction > 0 ? 'inset(0 92% 0 0 round 40px)' : 'inset(0 0 0 92% round 40px)',
        opacity: 0.3,
        duration: 0.97,
        ease: 'power4.inOut',
        clearProps: 'clipPath,opacity',
      })
      .from(image.parentElement, { scale: 1.15, xPercent: -6 * direction, duration: 1.15 }, 0.08)
      .from(elements(row, 'h3,p'), { x: -34 * direction, opacity: 0, stagger: 0.11 }, 0.38);
  }
  for (const card of elements(root, '[data-doctor]')) {
    sequence(card)
      .from(card.querySelector('div'), {
        clipPath: 'inset(100% 0 0 0 round 45%)',
        duration: 1,
        ease: 'power4.inOut',
      })
      .from(
        card.querySelector('img'),
        { yPercent: 12, scale: 1.12, duration: 1.1, clearProps: 'transform' },
        0.05
      )
      .from(elements(card, 'h3,p'), { y: 22, opacity: 0, stagger: 0.08 }, 0.46);
  }
  for (const card of elements(root, '[data-step]')) {
    sequence(card)
      .from(card, { clipPath: 'inset(0 100% 0 0)', duration: 0.75 })
      .from(card.children, { y: 26, opacity: 0, stagger: 0.12 }, 0.05);
  }
  for (const story of elements(root, '[data-folder]')) {
    sequence(story)
      .from(story, { y: 56, rotation: -7, scale: 0.8, opacity: 0, ease: 'back.out(1.2)' })
      .from(
        elements(story, '[data-sheet]'),
        { y: 90, rotation: 12, opacity: 0, stagger: 0.11, duration: 1.1, ease: 'back.out(1.4)' },
        0.27
      );
  }
}

function closing(root: HTMLElement) {
  const banner = root.querySelector<HTMLElement>('[data-banner]')!;
  const timeline = sequence(banner);
  timeline.from(banner, {
    clipPath: 'inset(14% 15% round 56px)',
    duration: 1.12,
    ease: 'power3.inOut',
  });
  titleReveal(banner.querySelector('h2')!, timeline, 0.4);
  depth(banner.querySelector('img')!, banner);
  for (const panel of elements(root, '#contact [data-panel]')) {
    sequence(panel)
      .from(panel, { y: 64, rotation: 4, scale: 0.95, opacity: 0, transformOrigin: 'right bottom' })
      .from(
        elements(panel, 'form > *'),
        { y: 22, opacity: 0, stagger: 0.075, duration: 0.58 },
        0.24
      );
  }
  const footer = root.querySelector('footer')!;
  sequence(footer)
    .from(elements(footer, '[data-footer-links] > *'), { y: 30, opacity: 0, stagger: 0.1 })
    .from(
      elements(footer, '[data-wordmark] span'),
      { yPercent: 120, rotation: 8, stagger: 0.043, duration: 0.95, ease: 'power4.out' },
      0.18
    );
}

export function startScenes(root: HTMLElement) {
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: true, autoRaf: false });
  const tick = (seconds: number) => lenis.raf(seconds * 1000);
  gsap.ticker.add(tick);
  lenis.on('scroll', ScrollTrigger.update);

  const scenes = gsap.context(() => {
    heroScroll(root);
    clinic(root);
    sections(root);
    closing(root);
  }, root);
  // Filters, mobile navigation, fonts and booking feedback can all shift subsequent sections.
  let frame = 0;
  const resize = new ResizeObserver(() => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      lenis.resize();
      ScrollTrigger.refresh();
    });
  });
  resize.observe(root);

  return {
    lenis,
    destroy() {
      resize.disconnect();
      cancelAnimationFrame(frame);
      scenes.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    },
  };
}
