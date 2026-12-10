const root = document.documentElement;
const nav = document.querySelector('nav');

// Theme + mobile menu
document.querySelector('.theme')?.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch {}
});
document.querySelector('.burger')?.addEventListener('click', () => nav?.classList.toggle('open'));

// Scroll progress + back to top
const bar = document.querySelector<HTMLElement>('.progress');
const topBtn = document.querySelector<HTMLElement>('.top');
window.addEventListener('scroll', () => {
  const max = root.scrollHeight - root.clientHeight;
  if (bar && max > 0) bar.style.width = (root.scrollTop / max) * 100 + '%';
  topBtn?.classList.toggle('show', root.scrollTop > 600);
}, { passive: true });
topBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Count-up stats
const co = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  co.unobserve(e.target);
  const el = e.target as HTMLElement;
  const n = Number(el.dataset.count), s = el.dataset.suffix || '', t0 = performance.now();
  const step = (t: number) => {
    const p = Math.min((t - t0) / 1200, 1);
    el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + s;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}));
document.querySelectorAll('[data-count]').forEach(el => co.observe(el));

// Cursor spotlight + card glow
const spot = document.querySelector<HTMLElement>('.spot');
window.addEventListener('pointermove', e => {
  if (spot) spot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});
document.querySelectorAll<HTMLElement>('.card').forEach(c => c.addEventListener('pointermove', e => {
  const r = c.getBoundingClientRect();
  c.style.setProperty('--x', e.clientX - r.left + 'px');
  c.style.setProperty('--y', e.clientY - r.top + 'px');
}));

// Typing roles
const roles = ['Full-stack developer', 'UI designer', 'Open-source tinkerer'];
const out = document.getElementById('role');
let ri = 0, ci = 0, del = false;
const tick = () => {
  if (!out) return;
  const w = roles[ri];
  out.textContent = w.slice(0, del ? --ci : ++ci);
  let t = del ? 40 : 80;
  if (!del && ci === w.length) { del = true; t = 1500; }
  else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; t = 300; }
  setTimeout(tick, t);
};
tick();

// Project filters
const fbtns = document.querySelectorAll<HTMLButtonElement>('.filters button');
fbtns.forEach(b => b.addEventListener('click', () => {
  fbtns.forEach(x => x.classList.toggle('on', x === b));
  document.querySelectorAll<HTMLElement>('.grid-projects .card').forEach(c =>
    c.classList.toggle('hide', b.dataset.f !== 'all' && c.dataset.cat !== b.dataset.f));
}));

// Contact form: validate, then open the visitor's email app (no backend needed)
const form = document.querySelector<HTMLFormElement>('#contact-form');
form?.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea').forEach(f => {
    const err = f.parentElement?.querySelector('.err');
    const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
    if (err) err.textContent = bad ? (f.type === 'email' ? 'Enter a valid email' : 'Required') : '';
    if (bad) ok = false;
  });
  if (!ok) return;
  const d = new FormData(form);
  const body = `${d.get('message')}\n\n${d.get('name')} <${d.get('email')}>`;
  form.querySelector<HTMLElement>('.ok')!.hidden = false;
  location.href = `mailto:stanley@stanley.me?subject=${encodeURIComponent(String(d.get('topic')))}&body=${encodeURIComponent(body)}`;
});
