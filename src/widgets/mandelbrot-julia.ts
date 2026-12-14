import { atribut, cz, planovac, posuvnik, priZmeneSirky, prvek, tlacitka } from './spolecne';

interface Oblast {
  re1: number;
  re2: number;
  im1: number;
  im2: number;
}

const OBLAST_M: Oblast = { re1: -2.2, re2: 0.8, im1: -1.35, im2: 1.35 };
const OBLAST_J: Oblast = { re1: -1.7, re2: 1.7, im1: -1.53, im2: 1.53 };
const VNITREK: [number, number, number] = [13, 17, 23];
// Barvy podle rychlosti úniku: rychle unikající body tmavě, okraj množiny světle.
const PALETA: [number, [number, number, number]][] = [
  [0, [10, 26, 51]],
  [0.45, [11, 83, 148]],
  [0.75, [111, 195, 255]],
  [1, [255, 246, 213]],
];

function barva(t: number): [number, number, number] {
  for (let i = 1; i < PALETA.length; i++) {
    const [t1, b1] = PALETA[i];
    const [t0, b0] = PALETA[i - 1];
    if (t <= t1) {
      const s = (t - t0) / (t1 - t0);
      return [0, 1, 2].map((k) => Math.round(b0[k] + s * (b1[k] - b0[k]))) as [number, number, number];
    }
  }
  return PALETA[PALETA.length - 1][1];
}

/**
 * Mandelbrotova množina a Juliova množina pro zvolený parametr c.
 * Kliknutím nebo tažením v Mandelbrotově množině se mění c.
 * Použití v Markdownu: <mandelbrot-julia re="-0.123" im="0.745"></mandelbrot-julia>
 */
class MandelbrotJulia extends HTMLElement {
  private re = -0.123;
  private im = 0.745;
  private maxIter = 100;
  private platnoM = prvek('canvas');
  private platnoJ = prvek('canvas');
  private popisJ = prvek('figcaption', 'w-popisek');
  private info = prvek('div', 'w-info');
  private obrazM: ImageData | null = null;
  private tazeni = false;
  private posuvniky: { nastav(v: number): void }[] = [];
  private prekresli = planovac(() => this.vykresli());

  connectedCallback() {
    if (this.posuvniky.length) return;
    this.classList.add('widget');
    this.re = atribut(this, 're', this.re);
    this.im = atribut(this, 'im', this.im);

    const sRe = posuvnik('Re c', { min: -2, max: 0.6, krok: 0.001, hodnota: this.re }, (v) => this.nastavC(v, this.im, false));
    const sIm = posuvnik('Im c', { min: -1.2, max: 1.2, krok: 0.001, hodnota: this.im }, (v) => this.nastavC(this.re, v, false));
    const sIter = posuvnik('max. iterací', { min: 20, max: 300, krok: 10, hodnota: this.maxIter }, (v) => {
      this.maxIter = v;
      this.obrazM = null;
      this.prekresli();
    });
    this.posuvniky = [sRe, sIm];
    const ovladani = prvek('div', 'w-ovladani');
    ovladani.append(sRe.el, sIm.el, sIter.el);

    const predvolby = tlacitka(
      (
        [
          ['Douadyho králík', -0.123, 0.745],
          ['Bazilika', -1, 0],
          ['Dendrit', 0, 1],
          ['Kružnice', 0, 0],
          ['Cantorův prach', 0.3, 0],
          ['Spirála', -0.75, 0.11],
        ] as const
      ).map(([text, re, im]) => ({ text, akce: () => this.nastavC(re, im, true) })),
    );

    const dvojice = prvek('div', 'w-pair');
    const figM = prvek('figure');
    const figJ = prvek('figure');
    figM.style.margin = figJ.style.margin = '0';
    figM.append(this.platnoM, prvek('figcaption', 'w-popisek', 'Mandelbrotova množina – rovina parametru c. Klikněte nebo táhněte.'));
    figJ.append(this.platnoJ, this.popisJ);
    dvojice.append(figM, figJ);
    this.platnoM.style.cursor = 'crosshair';
    this.platnoM.setAttribute('aria-label', 'Mandelbrotova množina, kliknutím zvolíte parametr c');
    this.platnoJ.setAttribute('aria-label', 'Juliova množina pro zvolený parametr c');

    this.append(ovladani, predvolby, dvojice, this.info);
    this.nastavTazeni();
    priZmeneSirky(dvojice, () => {
      this.obrazM = null;
      this.vykresli();
    });
  }

  private nastavC(re: number, im: number, aktualizovatPosuvniky: boolean) {
    this.re = re;
    this.im = im;
    if (aktualizovatPosuvniky) {
      this.posuvniky[0].nastav(re);
      this.posuvniky[1].nastav(im);
    }
    this.prekresli();
  }

  private nastavTazeni() {
    const zvol = (e: PointerEvent) => {
      const b = this.platnoM.getBoundingClientRect();
      const re = OBLAST_M.re1 + ((e.clientX - b.left) / b.width) * (OBLAST_M.re2 - OBLAST_M.re1);
      const im = OBLAST_M.im2 - ((e.clientY - b.top) / b.height) * (OBLAST_M.im2 - OBLAST_M.im1);
      this.nastavC(Math.round(re * 1000) / 1000, Math.round(im * 1000) / 1000, true);
    };
    this.platnoM.addEventListener('pointerdown', (e) => {
      this.tazeni = true;
      this.platnoM.setPointerCapture(e.pointerId);
      zvol(e);
    });
    this.platnoM.addEventListener('pointermove', (e) => this.tazeni && zvol(e));
    const konec = () => {
      if (!this.tazeni) return;
      this.tazeni = false;
      this.prekresli();
    };
    this.platnoM.addEventListener('pointerup', konec);
    this.platnoM.addEventListener('pointercancel', konec);
  }

  /** Počet iterací do úniku z kruhu o poloměru 2, nebo 0, pokud bod neunikl. */
  private unik(zr: number, zi: number, cr: number, ci: number) {
    const max = this.maxIter;
    for (let k = 1; k <= max; k++) {
      const zr2 = zr * zr;
      const zi2 = zi * zi;
      if (zr2 + zi2 > 4) return k;
      zi = 2 * zr * zi + ci;
      zr = zr2 - zi2 + cr;
    }
    return 0;
  }

  private spocitej(platno: HTMLCanvasElement, o: Oblast, c: { re: number; im: number } | null) {
    const ctx = platno.getContext('2d')!;
    const { width: w, height: h } = platno;
    const obr = ctx.createImageData(w, h);
    const lut = Array.from({ length: this.maxIter + 1 }, (_, k) => barva(Math.log(Math.max(k, 1)) / Math.log(this.maxIter)));
    for (let y = 0; y < h; y++) {
      const im = o.im2 - ((y + 0.5) / h) * (o.im2 - o.im1);
      for (let x = 0; x < w; x++) {
        const re = o.re1 + ((x + 0.5) / w) * (o.re2 - o.re1);
        const k = c ? this.unik(re, im, c.re, c.im) : this.unik(0, 0, re, im);
        const [r, g, b] = k === 0 ? VNITREK : lut[k];
        const i = (y * w + x) * 4;
        obr.data[i] = r;
        obr.data[i + 1] = g;
        obr.data[i + 2] = b;
        obr.data[i + 3] = 255;
      }
    }
    return obr;
  }

  private vykresli() {
    const sirka = this.platnoM.parentElement!.clientWidth;
    // Během tažení se Juliova množina počítá v nižším rozlišení, aby odezva byla plynulá.
    const hustota = this.tazeni ? 0.5 : Math.min(window.devicePixelRatio || 1, 2);
    const wM = Math.round(sirka * Math.min(window.devicePixelRatio || 1, 2));
    const hM = Math.round(wM * 0.9);
    if (!this.obrazM || this.platnoM.width !== wM) {
      this.platnoM.width = wM;
      this.platnoM.height = hM;
      this.obrazM = this.spocitej(this.platnoM, OBLAST_M, null);
    }
    const ctx = this.platnoM.getContext('2d')!;
    ctx.putImageData(this.obrazM, 0, 0);
    const px = ((this.re - OBLAST_M.re1) / (OBLAST_M.re2 - OBLAST_M.re1)) * wM;
    const py = ((OBLAST_M.im2 - this.im) / (OBLAST_M.im2 - OBLAST_M.im1)) * hM;
    const s = wM / sirka;
    ctx.beginPath();
    ctx.arc(px, py, 6 * s, 0, 2 * Math.PI);
    ctx.fillStyle = '#d6336c';
    ctx.fill();
    ctx.lineWidth = 2 * s;
    ctx.strokeStyle = '#fff';
    ctx.stroke();

    const wJ = Math.round(sirka * hustota);
    this.platnoJ.width = wJ;
    this.platnoJ.height = Math.round(wJ * 0.9);
    this.platnoJ.getContext('2d')!.putImageData(this.spocitej(this.platnoJ, OBLAST_J, { re: this.re, im: this.im }), 0, 0);

    const c = `${cz(this.re)} ${this.im < 0 ? '−' : '+'} ${cz(Math.abs(this.im))} i`;
    this.popisJ.textContent = `Juliova množina pro c = ${c}`;
    const vM = this.unik(0, 0, this.re, this.im) === 0;
    this.info.innerHTML = `c = ${c} → ${
      vM
        ? '<strong>c pravděpodobně leží v M</strong>, Juliova množina je souvislá.'
        : '<strong>c neleží v M</strong>, Juliova množina je totálně nesouvislá (Cantorův prach).'
    }`;
  }
}

customElements.define('mandelbrot-julia', MandelbrotJulia);
