import * as Plot from '@observablehq/plot';
import { PLOT_STYL, atribut, cz, priZmeneSirky, prvek, tlacitka, tmavyRezim } from './spolecne';

interface Oblast {
  r1: number;
  r2: number;
  x1: number;
  x2: number;
}

// Body zdvojení periody r_k, akumulační bod r_∞ a začátek okna periody 3 (1 + √8).
const RK = [3, 1 + Math.sqrt(6), 3.54409, 3.564407, 3.569946, 1 + Math.sqrt(8)];
const OKRAJ = { horni: 12, prava: 16, dolni: 38, leva: 48 };

/**
 * Bifurkační diagram logistického zobrazení s přibližováním tažením (myší i prstem).
 * Použití v Markdownu: <bifurkacni-diagram rmin="2.8" rmax="4"></bifurkacni-diagram>
 */
class BifurkacniDiagram extends HTMLElement {
  private vychozi: Oblast = { r1: 2.8, r2: 4, x1: 0, x2: 1 };
  private oblast: Oblast = this.vychozi;
  private historie: Oblast[] = [];
  private ukazRk = true;
  private plocha?: HTMLDivElement;
  private vyber = prvek('div', 'w-vyber');
  private popis = prvek('p', 'w-popisek');
  private svg?: Element;
  private rozmer = { w: 0, h: 0 };

  connectedCallback() {
    if (this.plocha) return;
    this.classList.add('widget');
    this.vychozi = { r1: atribut(this, 'rmin', 2.8), r2: atribut(this, 'rmax', 4), x1: 0, x2: 1 };
    this.oblast = this.vychozi;

    const prepinac = prvek('label', 'w-prepinac');
    const box = prvek('input');
    box.type = 'checkbox';
    box.checked = this.ukazRk;
    box.addEventListener('change', () => {
      this.ukazRk = box.checked;
      this.vykresli();
    });
    prepinac.append(box, 'vyznačit body zdvojení periody rₖ');

    const ovladani = prvek('div');
    ovladani.append(
      tlacitka([
        { text: 'Celý diagram', akce: () => this.zobraz(this.vychozi) },
        { text: 'Kaskáda zdvojení', akce: () => this.zobraz({ r1: 3.4, r2: 3.6, x1: 0.3, x2: 0.92 }) },
        { text: 'Okno periody 3', akce: () => this.zobraz({ r1: 3.82, r2: 3.86, x1: 0, x2: 1 }) },
        { text: 'Kopie uvnitř okna', akce: () => this.zobraz({ r1: 3.841, r2: 3.8569, x1: 0.44, x2: 0.56 }) },
        { text: '↶ Zpět', akce: () => this.zpet() },
      ]),
      prepinac,
    );

    this.plocha = prvek('div', 'w-plocha');
    this.plocha.style.touchAction = 'none';
    this.append(ovladani, this.plocha, this.popis);
    this.nastavTazeni(this.plocha);
    priZmeneSirky(this.plocha, () => this.vykresli());
  }

  private zobraz(o: Oblast) {
    this.historie.push(this.oblast);
    this.oblast = o;
    this.vykresli();
  }

  private zpet() {
    const o = this.historie.pop();
    if (!o) return;
    this.oblast = o;
    this.vykresli();
  }

  private vykresli() {
    const { r1, r2, x1, x2 } = this.oblast;
    const W = Math.max(300, Math.min(1000, Math.round(this.plocha!.clientWidth)));
    const H = Math.round(W * 0.6);
    const sw = W - OKRAJ.leva - OKRAJ.prava;
    const sh = H - OKRAJ.horni - OKRAJ.dolni;
    this.rozmer = { w: W, h: H };

    // Při přiblížení ve svislém směru je potřeba víc iterací, aby byl obrázek stejně hustý.
    const vzorky = Math.round(Math.min(4000, 400 / Math.max(x2 - x1, 0.1)));
    const mrizka = new Float64Array(sw * sh).fill(Number.NaN);
    let maximum = 1;
    for (let i = 0; i < sw; i++) {
      const r = r1 + ((r2 - r1) * (i + 0.5)) / sw;
      let x = 0.5;
      for (let k = 0; k < 1500; k++) x = r * x * (1 - x);
      for (let k = 0; k < vzorky; k++) {
        x = r * x * (1 - x);
        if (x < x1 || x >= x2) continue;
        const idx = Math.floor(((x2 - x) / (x2 - x1)) * sh) * sw + i;
        const v = (mrizka[idx] || 0) + 1;
        mrizka[idx] = v;
        if (v > maximum) maximum = v;
      }
    }

    const tmavy = tmavyRezim();
    this.svg = Plot.plot({
      width: W,
      height: H,
      marginTop: OKRAJ.horni,
      marginRight: OKRAJ.prava,
      marginBottom: OKRAJ.dolni,
      marginLeft: OKRAJ.leva,
      style: PLOT_STYL,
      x: { domain: [r1, r2], label: 'r', tickFormat: (v: number) => cz(v, desetiny(r2 - r1)) },
      y: { domain: [x1, x2], label: 'x', tickFormat: (v: number) => cz(v, desetiny(x2 - x1)) },
      color: {
        type: 'log',
        domain: [1, Math.max(2, maximum)],
        range: tmavy ? ['#4f86c6', '#f2f7ff'] : ['#9ec5ea', '#08306b'],
      },
      marks: [
        Plot.raster(mrizka, {
          width: sw,
          height: sh,
          x1: r1,
          x2: r2,
          y1: x2,
          y2: x1,
          fill: (d: number) => d,
          imageRendering: 'pixelated',
        }),
        this.ukazRk
          ? Plot.ruleX(
              RK.filter((r) => r >= r1 && r <= r2),
              { stroke: '#d6336c', strokeDasharray: '4,3' },
            )
          : null,
        Plot.frame({ strokeOpacity: 0.3 }),
      ],
    });
    this.plocha!.replaceChildren(this.svg, this.vyber);
    this.vyber.hidden = true;
    this.popis.textContent =
      `Zobrazeno r ∈ [${cz(r1, 4)}; ${cz(r2, 4)}], x ∈ [${cz(x1, 3)}; ${cz(x2, 3)}]. ` +
      'Tažením myší nebo prstem vyberte obdélník, který chcete přiblížit.';
  }

  private nastavTazeni(plocha: HTMLDivElement) {
    let start: { x: number; y: number } | null = null;
    const bod = (e: PointerEvent) => {
      const b = plocha.getBoundingClientRect();
      return { x: e.clientX - b.left, y: e.clientY - b.top };
    };
    const obdelnik = (a: { x: number; y: number }, b: { x: number; y: number }) => ({
      left: Math.min(a.x, b.x),
      top: Math.min(a.y, b.y),
      width: Math.abs(a.x - b.x),
      height: Math.abs(a.y - b.y),
    });

    plocha.addEventListener('pointerdown', (e) => {
      start = bod(e);
      plocha.setPointerCapture(e.pointerId);
    });
    plocha.addEventListener('pointermove', (e) => {
      if (!start) return;
      const o = obdelnik(start, bod(e));
      Object.assign(this.vyber.style, {
        left: `${o.left}px`,
        top: `${o.top}px`,
        width: `${o.width}px`,
        height: `${o.height}px`,
      });
      this.vyber.hidden = false;
    });
    const konec = (e: PointerEvent) => {
      if (!start) return;
      const o = obdelnik(start, bod(e));
      start = null;
      this.vyber.hidden = true;
      if (o.width < 8 || o.height < 8) return;
      this.priblizNa(o.left, o.top, o.left + o.width, o.top + o.height);
    };
    plocha.addEventListener('pointerup', konec);
    plocha.addEventListener('pointercancel', () => {
      start = null;
      this.vyber.hidden = true;
    });
  }

  /** Převede obdélník v pixelech (vůči ploše) na rozsah parametrů a přiblíží. */
  private priblizNa(px1: number, py1: number, px2: number, py2: number) {
    if (!this.svg) return;
    const meritko = this.svg.getBoundingClientRect().width / this.rozmer.w;
    const sw = this.rozmer.w - OKRAJ.leva - OKRAJ.prava;
    const sh = this.rozmer.h - OKRAJ.horni - OKRAJ.dolni;
    const { r1, r2, x1, x2 } = this.oblast;
    const naR = (px: number) => r1 + (Math.min(Math.max(px / meritko - OKRAJ.leva, 0), sw) / sw) * (r2 - r1);
    const naX = (py: number) => x2 - (Math.min(Math.max(py / meritko - OKRAJ.horni, 0), sh) / sh) * (x2 - x1);
    const nova = { r1: naR(px1), r2: naR(px2), x1: naX(py2), x2: naX(py1) };
    if (nova.r2 - nova.r1 < 1e-6 || nova.x2 - nova.x1 < 1e-6) return;
    this.zobraz(nova);
  }
}

/** Počet desetinných míst popisků os podle šířky zobrazeného rozsahu. */
function desetiny(rozsah: number) {
  return Math.min(6, Math.max(1, Math.ceil(-Math.log10(rozsah)) + 1));
}

customElements.define('bifurkacni-diagram', BifurkacniDiagram);
