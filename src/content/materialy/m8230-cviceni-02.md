---
title: "Cvičení 2: Posloupnosti, posun, diference a monotonie"
description: "Dopředná diference, vyšší diference, konečný posun a monotonie posloupnosti z diference. Příklady k procvičení a notebook, který výpočty ověřuje numericky a graficky."
predmety: [m8230]
temata: [diferencni-pocet]
typ: [priklady, pdf, notebook]
cas: [diskretni]
uroven: zakladni
poradi: 2
ke-stazeni:
  - soubor: M8230_2_cviceni_zadani.pdf
    popis: "Zadání cvičení (PDF)"
  - soubor: M8230_cviko_2_posloupnosti_diference_monotonnost_python.ipynb
    popis: "Notebook – Python (.ipynb)"
  - soubor: M8230_cviko_2_posloupnosti_diference_monotonnost_R.ipynb
    popis: "Notebook – R (.ipynb)"
  - soubor: M8230_cviko_2_posloupnosti_diference_monotonnost_matlab.mlx
    popis: "Live Script – MATLAB (.mlx)"
notebook: M8230_cviko_2_posloupnosti_diference_monotonnost_python.ipynb
reseni: {}
autori: ["doc. RNDr. Lenka Přibylová, Ph.D.", "Mgr. Lucia Kajanová", "Mgr. Tomáš Halmazňa"]
---

Posloupnost jako funkce diskrétního času: dopředná diference, klesající faktoriálová mocnina, vyšší diference, konečný posun a monotonie. K dispozici jsou varianty pro Python, R a MATLAB.

## Zadání

**Značení.** Používáme dopřednou diferenci

$$
\Delta a(t)=a(t+1)-a(t),
$$

klesající faktoriálovou mocninu

$$
t^{(k)}=t(t-1)\cdots(t-k+1),
\qquad t^{(0)}=1,
$$

a harmonická čísla

$$
H_t=\sum_{j=1}^{t}\frac1j,
\qquad H_0=0.
$$

Při řešení lze používat tabulku vzorců k předmětu. Není-li uvedeno jinak, uvažujte celočíselné indexy, pro které mají všechny výrazy smysl.

### Úloha 1 – Základní diference

Vypočtěte první diferenci následujících posloupností a výsledek co nejvíce zjednodušte:

a) $a(t)=4t^3-3t^2+2t-5$,\
b) $a(t)=3^t$,\
c) $a(t)=2^{-t}$,\
d) $a(t)=\sin\!\left(\frac{\pi t}{2}\right)$,\
e) $a(t)=\cos\!\left(\frac{\pi t}{3}\right)$,\
f) $a(t)=\ln t$, $t\ge 1$,\
g) $a(t)=H_t$.

### Úloha 2 – Vyšší diference

U polynomiálních posloupností určete postupně diference až do první identicky nulové diference. U exponenciální posloupnosti vypočtěte první tři diference a z výsledků odhadněte obecný tvar $\Delta^k a(t)$:

a) $a(t)=t^4$,\
b) $a(t)=2t^4-3t^2+1$,\
c) $a(t)=t^{(5)}$,\
d) $a(t)=2^t$.

### Úloha 3

Najděte všechny posloupnosti splňující:

1.  $\Delta a(t)=(-1)^t$, $a(0)=0$.

### Úloha 4 – Konečný posun

Je dáno

$$
a(2)=4,\qquad
\Delta a(2)=-1,\qquad
\Delta^2a(2)=3,\qquad
\Delta^3a(2)=2,
$$

a všechny vyšší diference v bodě $t=2$ jsou nulové. Bez postupného dopočítávání mezilehlých členů určete $a(6)$.

### Úloha 5 – Monotónnost z diference

Pomocí znaménka první diference rozhodněte, pro která $t$ jsou následující posloupnosti rostoucí nebo klesající:

a) $a(t)=t^2-6t+4$, $t\ge0$,\
b) $a(t)=\displaystyle\frac{2^t}{t!}$, $t\ge0$,\
c) $a(t)=\displaystyle\frac{t}{t+1}$, $t\ge0$.

## Notebook

Notebook navazuje na úlohy ze zadání a ověřuje je numericky a graficky:

1. Čtyři posloupnosti: co nám řekne první diference?
2. Monotonie z první diference
3. Opakovaný posun
4. Vyšší diference polynomiální posloupnosti
5. Posloupnost z počátečních diferencí
