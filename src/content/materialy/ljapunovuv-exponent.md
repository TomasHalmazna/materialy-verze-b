---
title: Ljapunovův exponent a citlivost na počáteční podmínky
description: "Jupyter notebook: exponenciální vzdalování blízkých trajektorií, výpočet Ljapunovova exponentu logistického zobrazení v závislosti na parametru a úlohy k procvičení."
predmety: [m9bcf]
temata: [chaos]
typ: [notebook]
cas: [diskretni]
uroven: pokrocila
ke-stazeni:
  - soubor: ljapunovuv-exponent.ipynb
    popis: Jupyter notebook (.ipynb)
notebook: ljapunovuv-exponent.ipynb
autori: [doplnit]
aktualizovano: 2026-12-01
---

## O materiálu

Notebook ukazuje, jak numericky odhadnout **Ljapunovův exponent**

$$
\lambda(x_0) = \lim_{N \to \infty} \frac{1}{N} \sum_{n=0}^{N-1} \ln \lvert f'(x_n) \rvert
$$

pro logistické zobrazení a jak jeho znaménko souvisí s [bifurkačním diagramem](../bifurkacni-diagram/):
v periodických oknech je $\lambda < 0$, v bodech bifurkací $\lambda = 0$ a v chaotických oblastech $\lambda > 0$.

**Předpoklady:** Python 3 s balíčky `numpy` a `matplotlib` (např. distribuce Anaconda nebo JupyterHub MU).
Níže je statický náhled notebooku včetně uložených výstupů.
