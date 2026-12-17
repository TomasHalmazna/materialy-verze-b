---
title: "Cvičení 6: Sumace per partes a Eulerova metoda"
description: "Volba vhodné sumační techniky, sumace per partes a dvojitá suma. Notebook odvodí explicitní Eulerovu metodu, použije ji na logistický růst a zkoumá vliv délky kroku."
predmety: [m8230]
temata: [sumacni-pocet, diskretizace]
typ: [priklady, pdf, notebook]
cas: [diskretni, spojity]
uroven: zakladni
poradi: 6
ke-stazeni:
  - soubor: M8230_6_cviceni_zadani.pdf
    popis: "Zadání cvičení (PDF)"
  - soubor: M8230_cviko_6_Eulerova_metoda_python.ipynb
    popis: "Notebook – Python (.ipynb)"
  - soubor: M8230_cviko_6_Eulerova_metoda_R.ipynb
    popis: "Notebook – R (.ipynb)"
  - soubor: M8230_cviko_6_Eulerova_metoda_matlab.mlx
    popis: "Live Script – MATLAB (.mlx)"
notebook: M8230_cviko_6_Eulerova_metoda_python.ipynb
reseni: {}
autori: ["doc. RNDr. Lenka Přibylová, Ph.D.", "Mgr. Lucia Kajanová", "Mgr. Tomáš Halmazňa"]
---

Volba vhodné metody pro výpočet sumy, sumace per partes (lineární faktor krát geometrická posloupnost, harmonická čísla, logaritmus, opakovaná sumace per partes) a dvojitá suma. K dispozici jsou varianty pro Python, R a MATLAB.

## Zadání

### Úloha 1 – Volba vhodné metody

U každé sumy nejprve jednou větou uveďte, kterou techniku použijete, a potom ji vypočtěte:

a) $\displaystyle \sum_{j=1}^{n}j^2$,\
b) $\displaystyle \sum_{j=1}^{n}\frac1{j(j+3)}$,\
c) $\displaystyle \sum_{j=0}^{n-1}4^j$,\
d) $\displaystyle \sum_{j=1}^{n}\ln\!\left(\frac{j+1}{j}\right)$,\
e) $\displaystyle \sum_{j=0}^{n-1}j^{(3)}$.

### Úloha 2 – Lineární faktor krát geometrická posloupnost

Pomocí sumace per partes vypočtěte:

a) $\displaystyle \sum_{j=1}^{n}j\,3^j$,\
b) $\displaystyle \sum_{j=1}^{n}j\,2^j$,\
c) $\displaystyle \sum_{j=1}^{n}j\left(\frac12\right)^{j-1}$.

### Úloha 3 – Posunuté meze

Vypočtěte pro $1\le m<n$

$$
\sum_{j=m}^{n-1} j\,2^j
$$

pomocí sumace per partes a diskrétní Newtonovy–Leibnizovy formule.

### Úloha 4 – Harmonická čísla

Pomocí sumace per partes určete

$$
\sum_{j=1}^{n}H_j.
$$

### Úloha 5 – Harmonická čísla s vahou

Vypočtěte

$$
\sum_{j=1}^{n} j\,\Delta H_j
=
\sum_{j=1}^{n}\frac{j}{j+1}
$$

jednou přímo a jednou pomocí sumace per partes.

### Úloha 6 – Logaritmus a sumace per partes

Použijte vztah

$$
\Delta\ln(j!)=\ln(j+1)
$$

a sumaci per partes k výpočtu

$$
\sum_{j=0}^{n} j\ln(j+1).
$$

### Úloha 7 – Opakovaná sumace per partes

Vypočtěte

$$
\sum_{j=0}^{n}j^2\,5^j.
$$

### Úloha 8 – Dvojitá suma

Přepište dvojitou sumu

$$
S=\sum_{i=m}^{n}\sum_{j=m}^{i}a_j
$$

jako jedinou sumu. Potom výsledek použijte pro $a_j=1$ a pro $a_j=j$.

## Notebook: Eulerova metoda – od derivace k simulaci

Cíl: odvodit explicitní Eulerovu metodu

$$
x_{n+1}=x_n+h f(t_n,x_n),
$$

použít ji na model logistického růstu $x'(t)=\rho x(t)\left(1-\frac{x(t)}{K}\right)$ a zjistit, jak
výsledek ovlivňuje délka kroku $h$. Notebook obsahuje ruční výpočet dvou kroků a číselné srovnání
chyby a počtu kroků. Před spuštěním kódu si je dobré výsledek nejprve odhadnout.
