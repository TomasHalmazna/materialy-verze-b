---
title: "Cvičení 5: Určité součty a jejich aplikace"
description: "Racionální teleskopické, geometrické a goniometrické součty a harmonická čísla. Notebook propojuje určité součty, kumulaci a diference s časovými daty – incidence, kumulativní počet a prevalence na skutečných datech COVID-19."
predmety: [m8230]
temata: [sumacni-pocet, epidemiologicke-modely]
typ: [priklady, pdf, notebook, data]
cas: [diskretni]
uroven: zakladni
poradi: 5
ke-stazeni:
  - soubor: M8230_5_cviceni_zadani.pdf
    popis: "Zadání cvičení (PDF)"
  - soubor: M8230_cviko_5_aplikace_covid_python.ipynb
    popis: "Notebook – Python (.ipynb)"
  - soubor: M8230_cviko_5_aplikace_covid_R.ipynb
    popis: "Notebook – R (.ipynb)"
  - soubor: M8230_cviko_5_aplikace_covid_matlab.mlx
    popis: "Live Script – MATLAB (.mlx)"
  - soubor: covid_data_cviko.csv
    popis: "Data COVID-19 k notebooku (CSV)"
notebook: M8230_cviko_5_aplikace_covid_python.ipynb
reseni: {}
autori: ["doc. RNDr. Lenka Přibylová, Ph.D.", "Mgr. Lucia Kajanová", "Mgr. Tomáš Halmazňa"]
---

Výpočet určitých součtů – racionální teleskopické, geometrické a goniometrické součty, logaritmy a harmonická čísla – a jejich použití na časová data. K dispozici jsou varianty pro Python, R a MATLAB.

## Zadání

### Úloha 1 – Racionální teleskopické součty

Vypočtěte:

a) $\displaystyle \sum_{j=1}^{n}\frac1{j(j+1)}$,\
b) $\displaystyle \sum_{j=1}^{n}\frac1{j(j+2)}$,\
c) $\displaystyle \sum_{j=1}^{n}\frac1{j(j+5)}$,\
d) $\displaystyle \sum_{j=1}^{8}\frac1{j(j+1)(j+2)}$.

### Úloha 2 – Geometrické součty

Vypočtěte bez kalkulačky:

a) $\displaystyle \sum_{j=0}^{n-1}2^j$,\
b) $\displaystyle \sum_{j=0}^{n}\left(\frac12\right)^j$,\
c) $\displaystyle \sum_{j=2}^{n}3^{j-2}$.

### Úloha 3 – Goniometrické součty

Pomocí tabulkové antidiference vypočtěte:

a) $\displaystyle \sum_{j=0}^{n-1}\sin\!\left(\frac{\pi j}{2}\right)$,\
b) $\displaystyle \sum_{j=0}^{n-1}\cos\!\left(\frac{\pi j}{2}\right)$,\
c) $\displaystyle \sum_{j=1}^{n}\cos\!\left(\frac{\pi j}{3}\right)$.

### Úloha 4 – Logaritmy a harmonická čísla

Vypočtěte:

a) $\displaystyle \sum_{j=1}^{n}\ln j$,\
b) $\displaystyle \sum_{j=1}^{n}\ln\!\left(1+\frac1j\right)$,\
c) $\displaystyle \sum_{j=1}^{n}\frac1{j+1}$,\
d) $\displaystyle \sum_{j=m}^{n-1}\frac1{j+1}$.

## Notebook: určité součty v aplikaci

Cílem je propojit **určité součty, kumulaci a diference** s časovými daty.

1. **Vyřešený příklad – incidence a kumulativní počet případů.** Kumulativní počet $C(t)$ splňuje
   $C(t+1)=C(t)+i(t)$, tedy $\Delta C(t)=i(t)$, a naopak $C(t)=C(0)+\sum_{s=0}^{t-1}i(s)$.
2. **Vyřešený příklad – prevalence při pevné délce aktivity**, kdy každý nový případ zůstává aktivní
   přesně $L$ časových kroků.
3. **Minibadatelský projekt** – stejné myšlenky samostatně na skutečných datech COVID-19
   z Ministerstva zdravotnictví ČR (`covid_data_cviko.csv`): načtení a výběr dat, incidence
   a kumulativní počet, evidovaná prevalence a jednoduchý model prevalence s pevnou délkou $L$.
