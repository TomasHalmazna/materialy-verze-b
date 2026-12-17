---
title: "Cvičení 3: Pravidla pro diference a diferenční tabulka"
description: "Součinové a podílové pravidlo, rekonstrukce posloupnosti z diferencí, diferenční tabulka a faktoriálové mocniny. V notebooku diferenční tabulka odhalí strukturu zašuměných dat a model se odhadne metodou nejmenších čtverců."
predmety: [m8230]
temata: [diferencni-pocet, odhad-parametru]
typ: [priklady, pdf, notebook]
cas: [diskretni]
uroven: zakladni
poradi: 3
ke-stazeni:
  - soubor: M8230_3_cviceni_zadani.pdf
    popis: "Zadání cvičení (PDF)"
  - soubor: M8230_cviko_3_diferencni_tabulka_MNC_python.ipynb
    popis: "Notebook – Python (.ipynb)"
  - soubor: M8230_cviko_3_diferencni_tabulka_MNC_R.ipynb
    popis: "Notebook – R (.ipynb)"
  - soubor: M8230_cviko_3_diferencni_tabulka_MNC_matlab.mlx
    popis: "Live Script – MATLAB (.mlx)"
notebook: M8230_cviko_3_diferencni_tabulka_MNC_python.ipynb
reseni: {}
autori: ["doc. RNDr. Lenka Přibylová, Ph.D.", "Mgr. Lucia Kajanová", "Mgr. Tomáš Halmazňa"]
---

Součinové a podílové pravidlo pro diferenci, rekonstrukce posloupnosti z diferencí, diferenční tabulka a faktoriálové mocniny. K dispozici jsou varianty pro Python, R a MATLAB.

## Zadání

**Součinové pravidlo**

$$
\Delta(uv)(t)=u(t)\Delta v(t)+v(t+1)\Delta u(t).
$$

**Podílové pravidlo**

$$
\Delta\left(\frac uv\right)(t)
=
\frac{v(t)\Delta u(t)-u(t)\Delta v(t)}
{v(t)v(t+1)}.
$$

### Rekonstrukce posloupnosti z diferencí

Pro posloupnost platí

$$
a(t+n)
=
\sum_{j=0}^{n}
\binom{n}{j}\Delta^j a(t).
$$

Zvolíme-li počáteční bod $t_0$ a položíme $n=t-t_0$, dostáváme

$$
a(t)
=
\sum_{j=0}^{t-t_0}
\binom{t-t_0}{j}\Delta^j a(t_0).
$$

Pokud od určitého řádu diference mizí, tedy

$$
\Delta^m a(t)=0,
$$

rozvoj se zkrátí na

$$
\boxed{
a(t)
=
\sum_{j=0}^{m-1}
\binom{t-t_0}{j}\Delta^j a(t_0)
}.
$$

Pro $t_0=0$ tedy

$$
\boxed{
a(t)
=
a(0)
+\binom{t}{1}\Delta a(0)
+\binom{t}{2}\Delta^2 a(0)
+\cdots
+\binom{t}{m-1}\Delta^{m-1}a(0)
}.
$$

### Úloha 1 – Součinové pravidlo

Použijte pravidlo pro diferenci součinu. Výsledek zjednodušte:

a) $\Delta\!\left(t\,2^t\right)$,\
b) $\Delta\!\left(t^2\,3^t\right)$,\
c) $\Delta\!\left(t^{(3)}\,2^t\right)$,\
d) $\Delta\!\left((t+1)\sin\!\left(\frac{\pi t}{2}\right)\right)$.

### Úloha 2 – Podílové pravidlo

Použijte pravidlo pro diferenci podílu:

a) $\displaystyle \Delta\!\left(\frac{t}{t+1}\right)$,\
b) $\displaystyle \Delta\!\left(\frac{2^t}{t+1}\right)$,\
c) $\displaystyle \Delta\!\left(\frac{t^2+1}{t+1}\right)$,\
d) $\displaystyle \Delta\!\left(\frac{1}{t(t+1)}\right)$.

### Úloha 3 – Diferenční tabulka

Pro posloupnost

$$
\begin{array}{c|rrrrrr}
t      &0&1&2&3&4&5\\ \hline
a(t)   &1&6&15&28&45&66
\end{array}
$$

sestavte tabulku prvních, druhých a třetích diferencí. Na základě tabulky určete polynom $p(t)$ nejnižšího možného stupně, který zadané hodnoty vytváří.

### Úloha 4 – Faktoriálové mocniny

Vypočtěte bez roznásobování:

a) $\Delta t^{(6)}$,\
b) $\Delta^2t^{(6)}$,\
c) $\Delta^4t^{(6)}$,\
d) $\Delta^3\binom{t}{5}$,\
e) $\Delta^5\binom{t}{5}$.

## Notebook: diferenční tabulka a metoda nejmenších čtverců

K dispozici jsou modelová naměřená data s malou chybou měření. Úkolem je:

- prozkoumat naměřené hodnoty,
- využít diference k odhalení jejich struktury,
- navrhnout vhodný model,
- odhadnout jeho parametry metodou nejmenších čtverců,
- posoudit, jak dobře model data popisuje.

Postup řešení není předem připraven. K vyhledání vhodné syntaxe lze využít AI, získaný kód je však
potřeba zkontrolovat, upravit pro daná data a interpretovat jeho výstupy. Notebook obsahuje pravidla
práce s AI a u každého kroku místo pro záznam postupu a pozorování.
