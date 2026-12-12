const wrap = (value, length) => ((value % length) + length) % length;
const ease = 'cubic-bezier(.22,1,.36,1)';

export function mountWheel(track) {
  const cards = [...track.children];
  const captions = [...document.querySelectorAll('.wheel-caption article')];
  const counter = document.querySelector('.wheel-controls span');
  // A second lap puts the wrap point outside the viewport, even with four projects.
  cards.forEach(card => track.append(card.cloneNode(true)));
  const slots = [...track.children];
  const count = cards.length;
  let position = 1;
  let target = position;
  let velocity = 0;
  let frame = 0;
  let lastFrame = 0;
  let width, radius, step;
  let active = -1;
  let shown = 0;
  let captionAnimation;
  let gesture = null;
  let dragged = false;

  function offset(i) {
    const d = wrap(i - position, slots.length);
    return d > slots.length / 2 ? d - slots.length : d;
  }

  function switchCaption() {
    if (captionAnimation || shown === active) return;
    const show = () => {
      captions[shown].hidden = true;
      shown = active;
      captions[shown].hidden = false;
      captionAnimation = null;
      captions[shown].animate([
        { opacity: 0, translate: '0 12px', filter: 'blur(6px)' },
        { opacity: 1, translate: '0 0', filter: 'blur(0)' }
      ], { duration: 450, easing: ease });
    };
    captionAnimation = captions[shown].animate([
      { opacity: 1, translate: '0 0', filter: 'blur(0)' },
      { opacity: 0, translate: '0 -8px', filter: 'blur(6px)' }
    ], { duration: 450, easing: ease, fill: 'forwards' });
    captionAnimation.onfinish = () => { captionAnimation.cancel(); show(); };
  }

  function render() {
    slots.forEach((tile, i) => {
      const d = offset(i);
      const selected = i === wrap(Math.round(position), slots.length);
      tile.style.transform = 'translateX(-50%) scale(' + (1 - .08 * Math.min(1, Math.abs(d))) + ') rotate(' + d * step + 'deg)';
      tile.style.opacity = Math.abs(d) > 3.4 ? 0 : 1;
      tile.style.visibility = Math.abs(d) > 3.4 ? 'hidden' : 'visible';
      tile.setAttribute('aria-current', String(selected));
      tile.tabIndex = Math.abs(d) <= 1.5 ? 0 : -1;
    });
    const next = wrap(Math.round(position), count);
    if (next === active) return;
    const initial = active < 0;
    active = next;
    counter.textContent = String(next + 1).padStart(2, '0') + ' / ' + String(count).padStart(2, '0');
    if (initial) {
      captions.forEach((el,i) => { el.hidden = i !== next; });
      shown = next;
    } else switchCaption();
  }

  function measure() {
    const w = track.clientWidth;
    width = w < 768 ? Math.min(w * .6, 300) : Math.min(Math.max(w * .19, 220), 330);
    radius = width * (w < 768 ? 2.6 : 3.3);
    step = 1.1 * width / radius * 180 / Math.PI;
    track.style.setProperty('--tile', width + 'px');
    track.style.setProperty('--radius', radius + 'px');
    track.style.height = (1.75 * .82 * width) + 'px';
    render();
  }

  // Closed-form solution for the reference spring (mass 1, stiffness 120, damping 22).
  function advance(time) {
    const dt = Math.min(.064, (time - lastFrame) / 1000);
    lastFrame = time;
    const displacement = position - target;
    const slow = (velocity + 12 * displacement) / 2;
    const fast = displacement - slow;
    const a = slow * Math.exp(-10 * dt);
    const b = fast * Math.exp(-12 * dt);
    position = target + a + b;
    velocity = -10 * a - 12 * b;
    if (Math.abs(position - target) < .0005 && Math.abs(velocity) < .005) {
      position = target;
      velocity = 0;
      frame = 0;
    } else frame = requestAnimationFrame(advance);
    render();
  }
  function settle(to) {
    target = to;
    if (!frame) {
      lastFrame = performance.now();
      frame = requestAnimationFrame(advance);
    }
  }

  track.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    cancelAnimationFrame(frame); frame = 0; velocity = 0; dragged = false;
    gesture = { id: event.pointerId, start: event.clientX, startY: event.clientY, position, x: event.clientX, time: event.timeStamp, speed: 0 };
  });
  window.addEventListener('pointermove', event => {
    if (event.pointerId !== gesture?.id) return;
    const dx = event.clientX - gesture.start;
    if (!dragged && Math.abs(dx) <= Math.max(4, Math.abs(event.clientY - gesture.startY))) return;
    if (!dragged) { dragged = true; track.setPointerCapture(event.pointerId); }
    const dt = Math.max(1, event.timeStamp - gesture.time);
    gesture.speed = (event.clientX - gesture.x) * 1000 / dt;
    gesture.x = event.clientX; gesture.time = event.timeStamp;
    position = gesture.position - dx / (1.1 * width);
    render();
  });
  function release(event) {
    if (event.pointerId !== gesture?.id) return;
    const speed = event.type === 'pointercancel' || event.timeStamp - gesture.time > 100 ? 0 : gesture.speed;
    if (dragged) settle(Math.round(position - speed / (1.1 * width) * .25));
    else settle(Math.round(position));
    gesture = null;
  }
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  slots.forEach((card, i) => card.addEventListener('click', event => {
    if (!dragged || event.detail === 0) settle(position + offset(i));
  }));
  function move(direction) { settle(Math.round(frame ? target : position) + direction); }
  track.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1);
  });
  document.querySelector('[aria-label="Previous project"]').addEventListener('click', () => move(-1));
  document.querySelector('[aria-label="Next project"]').addEventListener('click', () => move(1));
  measure();
  new ResizeObserver(measure).observe(track);
}
