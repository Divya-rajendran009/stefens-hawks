/* Scroll lighting and contextual interaction hints */
(() => {
  const header = document.querySelector('body > header');
  if (!header) return;
  const progress = document.createElement('div');
  progress.className = 'reading-progress';
  progress.setAttribute('aria-hidden', 'true');
  header.append(progress);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const visuals = [...document.querySelectorAll('.screen-stage')];
  const timelines = [...document.querySelectorAll('.steps')].filter(section => section.querySelector('.step-photo'));
  let scheduled = false;
  function update() {
    scheduled = false;
    const range = document.documentElement.scrollHeight - innerHeight;
    progress.style.setProperty('--progress', range > 0 ? Math.min(1, scrollY / range) : 0);
    for (const visual of visuals) {
      const rect = visual.getBoundingClientRect();
      const offset = motion.matches || rect.bottom < 0 || rect.top > innerHeight ? 0 : Math.max(-8, Math.min(8, (rect.top + rect.height / 2 - innerHeight / 2) * .025));
      visual.style.setProperty('--screen-y', offset + 'px');
    }
    for (const timeline of timelines) {
      const rect = timeline.getBoundingClientRect();
      const cards = [...timeline.children];
      let position;
      if (matchMedia('(max-width: 650px)').matches) {
        const focus = innerHeight * .55;
        position = cards.findIndex(card => card.getBoundingClientRect().bottom > focus);
        if (position < 0) position = cards.length - 1;
      } else {
        const fraction = Math.max(0, Math.min(1, (innerHeight * .8 - rect.top) / (innerHeight * .65)));
        position = Math.min(cards.length - 1, Math.floor(fraction * cards.length));
      }
      timeline.style.setProperty('--timeline-progress', (position + 1) / cards.length);
      cards.forEach((card, index) => card.classList.toggle('step-active', index === position));
    }
  }
  function schedule() {
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  }
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  motion.addEventListener('change', schedule);
  update();

  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const hint = document.createElement('div');
  hint.className = 'visual-cursor';
  hint.setAttribute('aria-hidden', 'true');
  document.body.append(hint);
  const hide = () => hint.classList.remove('active');
  document.querySelectorAll('.screen-device').forEach(device => {
    device.addEventListener('pointerenter', event => {
      if (!finePointer.matches || motion.matches || event.pointerType !== 'mouse') return;
      hint.textContent = 'View screen ↗';
      hint.style.transform = `translate(${event.clientX + 16}px,${event.clientY + 16}px)`;
      hint.classList.add('active');
    });
    device.addEventListener('pointermove', event => {
      if (hint.classList.contains('active')) hint.style.transform = `translate(${event.clientX + 16}px,${event.clientY + 16}px)`;
    });
    device.addEventListener('pointerleave', hide);
    device.addEventListener('blur', hide);
  });
  addEventListener('scroll', hide, {passive:true});
  motion.addEventListener('change', hide);
})();
