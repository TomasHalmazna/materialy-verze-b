import * as Plot from '@observablehq/plot';
import { BARVY, PLOT_STYL, atribut, cz, czOsa, planovac, posuvnik, priZmeneSirky, prvek, sirkaPanelu } from './spolecne';

/**
 * Pavučinový diagram a časová řada logistického zobrazení x ↦ r·x·(1 − x).
 * Použití v Markdownu: <pavucinovy-diagram r="2.8" x0="0.1" n="40"></pavucinovy-diagram>
 */
class PavucinovyDiagram extends HTMLElement {
  private r = 2.8;
  private x0 = 0.1;
  private n = 40;
  private grafy?: HTMLDivElement;
  private info = prvek('div', 'w-info');

  connectedCallback() {
    if (this.grafy) return;
    this.classList.add('widget');
    this.r = atribut(this, 'r', this.r);
    this.x0 = atribut(this, 'x0', this.x0);
    this.n = atribut(this, 'n', this.n);
    const prekresli = planovac(() => this.vykresli());

    const ovladani = prvek('div', 'w-ovladani');
    ovladani.append(
      posuvnik('parametr r', { min: 0, max: 4, krok: 0.01, hodnota: this.r }, (v) => ((this.r = v), prekresli())).el,
      posuvnik('počáteční x₀', { min: 0, max: 1, krok: 0.01, hodnota: this.x0 }, (v) => ((this.x0 = v), prekresli())).el,
      posuvnik('počet iterací', { min: 1, max: 200, krok: 1, hodnota: this.n }, (v) => ((this.n = v), prekresli())).el,
    );
    this.grafy = prvek('div', 'w-pair');
    this.append(ovladani, this.grafy, this.info);
    priZmeneSirky(this.grafy, () => this.vykresli());
  }

  private vykresli() {
    const { r, x0, n } = this;
    const f = (x: number) => r * x * (1 - x);
    const orbita = [x0];
    for (let i = 0; i < n; i++) orbita.push(f(orbita[i]));
    const pavucina: [number, number][] = [[orbita[0], 0]];
    for (let i = 0; i < n; i++) pavucina.push([orbita[i], orbita[i + 1]], [orbita[i + 1], orbita[i + 1]]);
    const pevneBody = [{ x: 0, m: r }, ...(r > 1 ? [{ x: 1 - 1 / r, m: 2 - r }] : [])].map((p) => ({
      ...p,
      stabilni: Math.abs(p.m) < 1,
    }));
    const mrizka = Array.from({ length: 201 }, (_, i) => i / 200);

    const w = sirkaPanelu(this.grafy!.clientWidth);
    const h = Math.min(w, 420);
    const graf = Plot.plot({
      width: w,
      height: h,
      marginTop: 30,
      style: PLOT_STYL,
      x: { domain: [0, 1], label: 'xₙ', tickFormat: czOsa },
      y: { domain: [0, 1], label: 'xₙ₊₁', tickFormat: czOsa },
      marks: [
        Plot.line([[0, 0], [1, 1]], { stroke: 'currentColor', strokeOpacity: 0.4 }),
        Plot.line(mrizka, { x: (x: number) => x, y: f, stroke: BARVY.modra, strokeWidth: 2.5 }),
        Plot.line(pavucina, { stroke: BARVY.ruzova, strokeWidth: 1 }),
        Plot.dot(pevneBody, {
          x: 'x',
          y: 'x',
          r: 6,
          stroke: BARVY.zelena,
          strokeWidth: 2,
          fill: (d: { stabilni: boolean }) => (d.stabilni ? BARVY.zelena : 'white'),
        }),
      ],
    });
    const rada = Plot.plot({
      width: w,
      height: h,
      marginTop: 30,
      style: PLOT_STYL,
      x: { label: 'n' },
      y: { domain: [0, 1], label: 'xₙ', tickFormat: czOsa },
      marks: [
        Plot.line(orbita, { x: (_: number, i: number) => i, y: (d: number) => d, stroke: BARVY.modra }),
        Plot.dot(orbita, { x: (_: number, i: number) => i, y: (d: number) => d, fill: BARVY.modra, r: 2.5 }),
      ],
    });
    this.grafy!.replaceChildren(graf, rada);
    this.info.innerHTML = pevneBody
      .map(
        (p) =>
          `<div>pevný bod x* = ${cz(p.x, 4)}, multiplikátor f′(x*) = ${cz(p.m)} → <strong>${
            p.stabilni ? 'stabilní' : 'nestabilní'
          }</strong></div>`,
      )
      .join('');
  }
}

customElements.define('pavucinovy-diagram', PavucinovyDiagram);
