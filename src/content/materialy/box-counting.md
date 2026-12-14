---
title: Fraktální dimenze metodou box-counting
description: "Výklad a Jupyter notebook: odhad box-counting dimenze Sierpińského trojúhelníku vygenerovaného metodou chaos game, porovnání s teoretickou hodnotou."
predmety: [m9bcf]
temata: [fraktaly]
typ: [notebook, vyklad]
cas: [diskretni]
uroven: pokrocila
ke-stazeni:
  - soubor: box-counting.ipynb
    popis: Jupyter notebook (.ipynb)
notebook: box-counting.ipynb
autori: [doplnit]
aktualizovano: 2026-12-01
---

## Myšlenka

Pokryjeme množinu $A \subset \mathbb R^2$ čtvercovou sítí o straně $\varepsilon$ a označíme $N(\varepsilon)$ počet
čtverců, které množinu zasahují. U „hladkých“ objektů platí $N(\varepsilon) \sim \varepsilon^{-d}$, kde $d$ je
topologická dimenze (úsečka $d = 1$, čtverec $d = 2$). U fraktálů je exponent obecně neceločíselný:

$$
\dim_B A = \lim_{\varepsilon \to 0} \frac{\ln N(\varepsilon)}{\ln (1/\varepsilon)} .
$$

Pro soběpodobnou množinu složenou z $m$ kopií zmenšených koeficientem $s$ (a splňující podmínku otevřené množiny)
je $\dim_B A = \dfrac{\ln m}{\ln (1/s)}$. Sierpińského trojúhelník má $m = 3$, $s = 1/2$, tedy $\dim_B = \ln 3 / \ln 2 \approx 1{,}585$.

## Notebook

Notebook vygeneruje Sierpińského trojúhelník metodou *chaos game* a odhadne jeho dimenzi lineární regresí
$\ln N(\varepsilon)$ proti $\ln(1/\varepsilon)$.
