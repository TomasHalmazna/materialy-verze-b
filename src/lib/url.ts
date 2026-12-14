// Odkazy uvnitř webu musí respektovat `base` (web může běžet v podsložce,
// např. https://organizace.github.io/repozitar/).
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(cesta = ''): string {
  return `${BASE}/${cesta.replace(/^\//, '')}`;
}

export function urlKatalogu(filtry: Record<string, string | string[]> = {}): string {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(filtry)) p.set(k, Array.isArray(v) ? v.join(',') : v);
  const q = p.toString();
  return url('katalog/') + (q ? `?${q}` : '');
}

export function urlSouboru(material: string, soubor: string): string {
  return url(`materialy/${material}/${soubor}`);
}
