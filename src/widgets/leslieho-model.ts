import * as Plot from '@observablehq/plot';
import { BARVY, PLOT_STYL, atribut, cz, planovac, posuvnik, priZmeneSirky, prvek } from './spolecne';

type Matice = number[][];
const nasob = (A: Matice, v: number[]) => A.map((radek) => radek.reduce((s, a, j) => s + a * v[j], 0));

/**
 * Leslieho model se čtyřmi věkovými třídami, volitelné f₂ a s₁.
 * Použití v Markdownu: <leslieho-model f2="1.2" s1="0.6"></leslieho-model>
 */
class LeslihoModel extends HTMLElement {
  private f2 = 1.2;
  private s1 = 0.6;
  private graf?: HTMLDivElement;
  private info = prvek('div', 'w-info');

  connectedCallback() {
    if (this.graf) return;
    this.classList.add('widget');
    this.f2 = atribut(this, 'f2', this.f2);
    this.s1 = atribut(this, 's1', this.s1);
    const prekresli = planovac(() => this.vykresli());
    const ovladani = prvek('div', 'w-ovladani');
    ovladani.append(
      posuvnik('plodnost f₂', { min: 0, max: 3, krok: 0.01, hodnota: this.f2 }, (v) => ((this.f2 = v), prekresli())).el,
      posuvnik('přežití s₁', { min: 0.05, max: 1, krok: 0.01, hodnota: this.s1 }, (v) => ((this.s1 = v), prekresli())).el,
    );
    this.graf = prvek('div');
    this.append(ovladani, this.graf, this.info);
    priZmeneSirky(this.graf, () => this.vykresli());
  }

  private vykresli() {
    const L: Matice = [
      [0, this.f2, 1.1, 0.4],
      [this.s1, 0, 0, 0],
      [0, 0.7, 0, 0],
      [0, 0, 0.5, 0],
    ];
    const data: { t: number; trida: string; pocet: number }[] = [];
    let n = [40, 30, 20, 10];
    for (let t = 0; t <= 40; t++) {
      n.forEach((v, i) => data.push({ t, trida: `třída ${i + 1}`, pocet: v }));
      n = nasob(L, n);
    }
    // Mocninná metoda pro dominantní vlastní číslo.
    let v = [1, 1, 1, 1];
    let lambda = 1;
    for (let k = 0; k < 500; k++) {
      const w = nasob(L, v);
      lambda = w.reduce((a, b) => a + b) / v.reduce((a, b) => a + b);
      v = w.map((x) => x / lambda);
    }

    const sirka = this.graf!.clientWidth;
    this.graf!.replaceChildren(
      Plot.plot({
        width: sirka,
        height: Math.min(420, Math.round(sirka * 0.6)),
        style: PLOT_STYL,
        y: { type: 'log', label: 'počet jedinců', grid: true },
        x: { label: 'čas t' },
        color: { legend: true, range: [BARVY.modra, BARVY.ruzova, BARVY.zelena, BARVY.oranzova] },
        marks: [Plot.line(data, { x: 't', y: 'pocet', stroke: 'trida', strokeWidth: 2 })],
      }),
    );
    const trend = lambda > 1.0005 ? 'roste' : lambda < 0.9995 ? 'vymírá' : 'je stacionární';
    this.info.innerHTML = `Dominantní vlastní číslo λ₁ ≈ <strong>${cz(lambda, 4)}</strong> → populace dlouhodobě <strong>${trend}</strong>.`;
  }
}

customElements.define('leslieho-model', LeslihoModel);
