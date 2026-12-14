import * as Plot from '@observablehq/plot';
import { BARVY, PLOT_STYL, atribut, cz, czOsa, planovac, posuvnik, priZmeneSirky, prvek } from './spolecne';

/**
 * Logistická rovnice x' = x(1 − x): přesné řešení vs. Eulerova metoda s krokem h.
 * Použití v Markdownu: <euler-logisticka h="0.5"></euler-logisticka>
 */
class EulerLogisticka extends HTMLElement {
  private h = 0.5;
  private graf?: HTMLDivElement;
  private info = prvek('div', 'w-info');

  connectedCallback() {
    if (this.graf) return;
    this.classList.add('widget');
    this.h = atribut(this, 'h', this.h);
    const prekresli = planovac(() => this.vykresli());
    const ovladani = prvek('div', 'w-ovladani');
    ovladani.append(posuvnik('krok h', { min: 0.05, max: 2.9, krok: 0.01, hodnota: this.h }, (v) => ((this.h = v), prekresli())).el);
    this.graf = prvek('div');
    this.append(ovladani, this.graf, this.info);
    priZmeneSirky(this.graf, () => this.vykresli());
  }

  private vykresli() {
    const h = this.h;
    const presne = Array.from({ length: 601 }, (_, i) => {
      const t = i * 0.05;
      return { t, x: 1 / (1 + 9 * Math.exp(-t)) };
    });
    const euler = [{ t: 0, x: 0.1 }];
    while (euler[euler.length - 1].t < 30) {
      const { t, x } = euler[euler.length - 1];
      euler.push({ t: t + h, x: x + h * x * (1 - x) });
    }
    const sirka = this.graf!.clientWidth;
    const PRESNE = 'přesné řešení ODR';
    const EULER = 'Eulerova metoda';
    this.graf!.replaceChildren(
      Plot.plot({
        width: sirka,
        height: Math.min(380, Math.round(sirka * 0.6)),
        style: PLOT_STYL,
        x: { label: 'čas t', domain: [0, 30] },
        y: { label: 'x', domain: [0, Math.max(1.4, ...euler.map((d) => d.x))], tickFormat: czOsa },
        color: { legend: true, domain: [PRESNE, EULER], range: [BARVY.modra, BARVY.ruzova] },
        marks: [
          Plot.ruleY([1], { stroke: 'currentColor', strokeOpacity: 0.3 }),
          Plot.line(presne, { x: 't', y: 'x', stroke: () => PRESNE, strokeWidth: 2.5 }),
          Plot.line(euler, { x: 't', y: 'x', stroke: () => EULER, strokeDasharray: '3,3' }),
          Plot.dot(euler, { x: 't', y: 'x', fill: () => EULER, r: 3 }),
        ],
      }),
    );
    const chovani =
      h < 1
        ? 'monotónní konvergence'
        : h < 2
          ? 'konvergence s oscilacemi'
          : h < Math.sqrt(6)
            ? 'stabilní cyklus periody 2'
            : 'zdvojování periody a chaos';
    this.info.innerHTML = `f′ₕ(1) = 1 − h = <strong>${cz(1 - h, 2)}</strong> → ${chovani}`;
  }
}

customElements.define('euler-logisticka', EulerLogisticka);
