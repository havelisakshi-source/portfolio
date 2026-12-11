import gsap from 'gsap';

// light that follows the cursor (uses --mx / --my in CSS)
export function spot(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - r.left}px`);
  el.style.setProperty('--my', `${e.clientY - r.top}px`);
}

// card leans toward the mouse
export function tilt(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width;
  const py = (e.clientY - r.top) / r.height;
  gsap.to(el, {
    rotateY: (px - 0.5) * 10,
    rotateX: -(py - 0.5) * 10,
    transformPerspective: 900,
    duration: 0.6,
    ease: 'power3.out',
  });
}

// spring back when the mouse leaves
export function untilt(e) {
  gsap.to(e.currentTarget, { rotateX: 0, rotateY: 0, duration: 1.2, ease: 'elastic.out(1, 0.4)' });
}