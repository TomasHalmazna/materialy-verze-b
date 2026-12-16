import fs from 'node:fs';
import path from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';

export type Material = CollectionEntry<'materialy'>;
export type Predmet = CollectionEntry<'predmety'>;
export type Tema = CollectionEntry<'temata'>;

const cs = new Intl.Collator('cs', { numeric: true });

export const idy = (refs: { id: string }[]) => refs.map((r) => r.id);

export async function nactiTemata(): Promise<Tema[]> {
  return (await getCollection('temata')).sort((a, b) => cs.compare(a.data.nazev, b.data.nazev));
}

export async function nactiPredmety(): Promise<Predmet[]> {
  const poradi = { vyuka: 0, 'pripravuje-se': 1 };
  return (await getCollection('predmety')).sort(
    (a, b) => poradi[a.data.stav] - poradi[b.data.stav] || cs.compare(a.data.stitek, b.data.stitek),
  );
}

export async function nactiMaterialy(): Promise<Material[]> {
  const [materialy, predmety, temata] = await Promise.all([
    getCollection('materialy'),
    getCollection('predmety'),
    getCollection('temata'),
  ]);
  const znamePredmety = new Set(predmety.map((p) => p.id));
  const znamaTemata = new Set(temata.map((t) => t.id));
  for (const m of materialy) {
    zkontrolujOdkazy(m, 'predmety', idy(m.data.predmety), znamePredmety, 'src/data/predmety.yaml');
    zkontrolujOdkazy(m, 'temata', idy(m.data.temata), znamaTemata, 'src/data/temata.yaml');
    zkontrolujSoubory(m);
  }
  for (const p of predmety) {
    for (const radek of p.data.osnova) {
      const nezname = idy(radek.temata).filter((t) => !znamaTemata.has(t));
      if (nezname.length) {
        throw new Error(`Předmět „${p.id}“: osnova odkazuje na neexistující téma ${nezname.join(', ')} (viz src/data/temata.yaml).`);
      }
    }
  }
  return materialy.sort((a, b) => cs.compare(a.data.title, b.data.title));
}

function zkontrolujOdkazy(m: Material, pole: string, hodnoty: string[], zname: Set<string>, registr: string) {
  const nezname = hodnoty.filter((h) => !zname.has(h));
  if (nezname.length) {
    throw new Error(
      `Materiál „${m.id}“: pole \`${pole}\` obsahuje neznámé id ${nezname.map((n) => `„${n}“`).join(', ')}. ` +
        `Povolené hodnoty jsou v ${registr}: ${[...zname].join(', ')}.`,
    );
  }
}

function zkontrolujSoubory(m: Material) {
  const soubory = [m.data.image, ...m.data['ke-stazeni'].map((k) => k.soubor), ...m.data.notebook].filter(
    (s): s is string => Boolean(s),
  );
  for (const s of soubory) {
    const cesta = path.resolve('public', 'materialy', m.id, s);
    if (!fs.existsSync(cesta)) {
      throw new Error(`Materiál „${m.id}“ odkazuje na soubor, který neexistuje: public/materialy/${m.id}/${s}`);
    }
  }
}

export const podlePoradi = (a: Material, b: Material) =>
  (a.data.poradi ?? Infinity) - (b.data.poradi ?? Infinity) || cs.compare(a.data.title, b.data.title);

export function velikostSouboru(material: string, soubor: string): string {
  const b = fs.statSync(path.resolve('public', 'materialy', material, soubor)).size;
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${Math.round(b / 1024)} kB`;
  return `${(b / 1024 / 1024).toFixed(1).replace('.', ',')} MB`;
}

export function pripona(soubor: string): string {
  return soubor.split('.').pop()?.toUpperCase() ?? '';
}

export function souvisejici(m: Material, vse: Material[], pocet = 3): Material[] {
  const moje = new Set(idy(m.data.temata));
  return vse
    .filter((x) => x.id !== m.id)
    .map((x) => ({ x, spolecna: idy(x.data.temata).filter((t) => moje.has(t)).length }))
    .filter((v) => v.spolecna > 0)
    .sort((a, b) => b.spolecna - a.spolecna || cs.compare(a.x.data.title, b.x.data.title))
    .slice(0, pocet)
    .map((v) => v.x);
}

/** sklonuj(2, 'materiál', 'materiály', 'materiálů') → "2 materiály" */
export function sklonuj(n: number, jeden: string, dva: string, pet: string): string {
  return `${n} ${n === 1 ? jeden : n >= 2 && n <= 4 ? dva : pet}`;
}

export const formatDatum = (d: Date) =>
  d.toLocaleDateString('cs-CZ', { day: 'numeric', month: 'long', year: 'numeric' });
