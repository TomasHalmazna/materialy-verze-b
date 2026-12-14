// Společné pomůcky pro interaktivní ukázky.

export const BARVY = {
  modra: '#0b5394',
  ruzova: '#d6336c',
  zelena: '#2a9d8f',
  oranzova: '#e9a23b',
};

export const tmavyRezim = () => matchMedia('(prefers-color-scheme: dark)').matches;

/** Číslo v české notaci s pevným počtem desetinných míst. */
export const cz = (v: number, mista = 3) =>
  v.toLocaleString('cs-CZ', { minimumFractionDigits: mista, maximumFractionDigits: mista });

/** Popisky os grafů s desetinnou čárkou (0,5 místo 0.5). */
export const czOsa = (v: number) => v.toLocaleString('cs-CZ', { maximumFractionDigits: 6 });

/** Číselný atribut elementu, např. <pavucinovy-diagram r="3.2">. */
export function atribut(el: HTMLElement, nazev: string, vychozi: number): number {
  const v = Number.parseFloat(el.getAttribute(nazev) ?? '');
  return Number.isFinite(v) ? v : vychozi;
}

export function prvek<K extends keyof HTMLElementTagNameMap>(tag: K, trida?: string, text?: string) {
  const el = document.createElement(tag);
  if (trida) el.className = trida;
  if (text) el.textContent = text;
  return el;
}

interface VolbyPosuvniku {
  min: number;
  max: number;
  krok: number;
  hodnota: number;
  format?: (v: number) => string;
}

export function posuvnik(popis: string, o: VolbyPosuvniku, priZmene: (v: number) => void) {
  const label = prvek('label', 'w-posuvnik');
  const vystup = prvek('output');
  const input = prvek('input');
  Object.assign(input, { type: 'range', min: String(o.min), max: String(o.max), step: String(o.krok), value: String(o.hodnota) });
  const mista = Math.max(0, -Math.floor(Math.log10(o.krok)));
  const format = o.format ?? ((v: number) => cz(v, mista));
  const obnov = () => (vystup.textContent = format(Number(input.value)));
  input.addEventListener('input', () => {
    obnov();
    priZmene(Number(input.value));
  });
  obnov();
  label.append(prvek('span', '', popis), vystup, input);
  return {
    el: label,
    nastav(v: number) {
      input.value = String(v);
      obnov();
    },
  };
}

export function tlacitka(volby: { text: string; akce: () => void }[]) {
  const obal = prvek('div', 'w-tlacitka');
  for (const v of volby) {
    const b = prvek('button', '', v.text);
    b.type = 'button';
    b.addEventListener('click', v.akce);
    obal.append(b);
  }
  return obal;
}

/** Sloučí více požadavků na překreslení do jednoho snímku. */
export function planovac(fn: () => void) {
  let ceka = false;
  return () => {
    if (ceka) return;
    ceka = true;
    requestAnimationFrame(() => {
      ceka = false;
      fn();
    });
  };
}

/** Překreslí ukázku při změně šířky (otočení telefonu, změna okna). */
export function priZmeneSirky(el: HTMLElement, fn: () => void) {
  let sirka = 0;
  let casovac: number | undefined;
  new ResizeObserver(([zaznam]) => {
    const w = Math.round(zaznam.contentRect.width);
    if (w === sirka) return;
    const prvni = sirka === 0;
    sirka = w;
    clearTimeout(casovac);
    if (prvni) fn();
    else casovac = window.setTimeout(fn, 120);
  }).observe(el);
}

/** Šířka jednoho ze dvou grafů vedle sebe (na úzkém displeji pod sebou). */
export const sirkaPanelu = (sirka: number) => (sirka >= 600 ? Math.floor((sirka - 16) / 2) : sirka);

export const PLOT_STYL = { fontSize: '12px', background: 'transparent' };
