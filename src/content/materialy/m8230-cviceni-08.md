---
title: "Cvičení 8: Rovnice druhého řádu a Bevertonův–Holtův model"
description: "Lineární rovnice druhého řádu s konstantními koeficienty: reálné, dvojnásobné a komplexní kořeny, pravá strana bez rezonance a s rezonancí. Badatelský miniprojekt: Bevertonův–Holtův model v periodicky proměnném prostředí."
predmety: [m8230]
temata: [linearni-rovnice-vyssiho-radu, linearni-rovnice-prvniho-radu, populacni-modely, periodicke-orbity]
typ: [priklady, pdf, notebook, projekt]
cas: [diskretni]
uroven: zakladni
poradi: 8
ke-stazeni:
  - soubor: M8230_8_cviceni_zadani.pdf
    popis: "Zadání cvičení (PDF)"
  - soubor: M8230_badatelsky_miniprojekt_BH.ipynb
    popis: "Miniprojekt – Python (.ipynb)"
  - soubor: M8230_badatelsky_miniprojekt_BH_R.ipynb
    popis: "Miniprojekt – R (.ipynb)"
  - soubor: M8230_badatelsky_miniprojekt_BH.mlx
    popis: "Miniprojekt – MATLAB (.mlx)"
notebook: M8230_badatelsky_miniprojekt_BH.ipynb
reseni: {}
autori: ["doc. RNDr. Lenka Přibylová, Ph.D.", "Mgr. Lucia Kajanová", "Mgr. Tomáš Halmazňa"]
---

Lineární rovnice druhého řádu s konstantními koeficienty – dva různé reálné kořeny, dvojnásobný kořen, komplexně sdružené kořeny, nehomogenní rovnice bez rezonance a s rezonancí. Druhou částí cvičení je badatelský miniprojekt. K dispozici jsou varianty pro Python, R a MATLAB.

## Zadání

### Úloha 1 – Dva různé reálné kořeny

Vyřešte počáteční úlohu

$$
x(t+2)-5x(t+1)+6x(t)=0,
\qquad x(0)=2,\quad x(1)=5.
$$

### Úloha 2 – Dvojnásobný kořen

Vyřešte

$$
x(t+2)-6x(t+1)+9x(t)=0,
\qquad x(0)=1,\quad x(1)=6.
$$

### Úloha 3 – Komplexně sdružené kořeny

Vyřešte

$$
x(t+2)-2x(t+1)+2x(t)=0,
\qquad x(0)=1,\quad x(1)=2.
$$

### Úloha 4 – Nehomogenní rovnice bez rezonance

Vyřešte

$$
x(t+2)-5x(t+1)+6x(t)=4,
\qquad x(0)=2,\quad x(1)=1.
$$

### Úloha 5 – Rezonance s exponenciální pravou stranou

Vyřešte

$$
x(t+2)-5x(t+1)+6x(t)=3^{t+1},
\qquad x(0)=1,\quad x(1)=5.
$$

## Badatelský miniprojekt: Bevertonův–Holtův model v proměnném prostředí

Jak ovlivní periodické změny kapacity prostředí dlouhodobou velikost populace?

$$
x_{t+1}=\frac{rK_t x_t}{K_t+(r-1)x_t},\qquad r=2,\quad x_0>0,
\qquad
K_t=100\left(1+A\cos\frac{2\pi t}{p}\right),\quad 0\le A<1.
$$

- **Analyticky:** substitucí $y_t=1/x_t$ získat lineární rovnici,
  najít její periodické partikulární řešení pro $p=2$, $A=0{,}4$ a pro $p=4$, $A=0{,}5$, vyjádřit
  obecné řešení a zdůvodnit, proč ostatní kladná řešení konvergují k periodickému.
- **Numericky:** simulace pro různá počáteční data a srovnání průměrné ustálené populace při
  kolísající kapacitě.
- **Badatelský závěr** podle článku [Bohner–Warth: *The Beverton–Holt dynamic equation*](https://web.mst.edu/bohner/papers/tbhde.pdf).
