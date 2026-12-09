// ПР4: JS лише для UX — підсвітка клавіш при фізичному натисканні та стан Lock-клавіш.
// Автор: Кучеренко М.Б., група КІД-42
const last = document.getElementById('last');
const toggles = { CapsLock: false, NumLock: false, ScrollLock: false };

function keyEl(code) { return document.querySelector(`.k[data-code="${code}"]`); }
function show(el) { last.textContent = el ? el.querySelector('.k__main').textContent || 'Space' : '—'; }
function toggle(code) {
  if (!(code in toggles)) return;
  toggles[code] = !toggles[code];
  keyEl(code)?.classList.toggle('is-on', toggles[code]);
  document.querySelector(`.led[data-led="${code}"]`)?.classList.toggle('is-on', toggles[code]);
}

document.addEventListener('keydown', (e) => {
  const el = keyEl(e.code);
  if (!el) return;
  if (['Tab', 'Space', 'Backspace', 'Quote', 'Slash', 'F1', 'F3', 'F5', 'F6', 'F7', 'ContextMenu', 'AltLeft', 'AltRight'].includes(e.code)) e.preventDefault();
  el.classList.add('is-pressed');
  if (!e.repeat) toggle(e.code);
  show(el);
});
document.addEventListener('keyup', (e) => keyEl(e.code)?.classList.remove('is-pressed'));
window.addEventListener('blur', () => document.querySelectorAll('.is-pressed').forEach((k) => k.classList.remove('is-pressed')));

document.querySelectorAll('.k').forEach((el) => el.addEventListener('click', () => { toggle(el.dataset.code); show(el); }));
