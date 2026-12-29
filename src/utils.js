const KEY = "cyrillic-progress-v1";
export function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
export function save(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} }
// What the voice should read for letters it pronounces badly on their own
const SPOKEN = { "Й": "ой" };
export function say(t) {
  try { const u = new SpeechSynthesisUtterance(SPOKEN[t] || t); u.lang = "ru-RU"; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {}
}
export const learned = (p, l) => (p[l] || 0) >= 2;
export const rnd = (a) => a[Math.floor(Math.random() * a.length)];
export const shuffle = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
