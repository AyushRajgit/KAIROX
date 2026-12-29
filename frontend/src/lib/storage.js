export function readLocal(key, fallback) {
  try { const value = localStorage.getItem('kairox.' + key); return value ? JSON.parse(value) : fallback; }
  catch { return fallback; }
}
export function writeLocal(key, value) {
  try { localStorage.setItem('kairox.' + key, JSON.stringify(value)); } catch { /* Storage may be unavailable. */ }
}
