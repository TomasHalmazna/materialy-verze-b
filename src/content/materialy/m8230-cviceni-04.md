---
title: "Cvičení 4: Faktoriálové mocniny a neurčité sumy"
description: "Převody mezi mocninami a faktoriálovými mocninami, neurčité sumy, racionální posloupnosti, logaritmus a harmonická čísla, teleskopické a mocninné sumy."
predmety: [m8230]
temata: [sumacni-pocet, diferencni-pocet]
typ: [priklady, pdf]
cas: [diskretni]
uroven: zakladni
poradi: 4
ke-stazeni:
  - soubor: M8230_4_cviceni_zadani.pdf
    popis: "Zadání cvičení (PDF)"
reseni: {}
autori: ["doc. RNDr. Lenka Přibylová, Ph.D.", "Mgr. Lucia Kajanová", "Mgr. Tomáš Halmazňa"]
---

Převody mezi bázemi mocnin a faktoriálových mocnin, neurčité sumy (antidiference), racionální posloupnosti, logaritmus a harmonická čísla, teleskopické a mocninné sumy. K převodům se hodí [tabulky Stirlingových čísel](../m8230-prednaska/M8230-Stirlingova_cisla.pdf) a [tabulka vzorců](../m8230-prednaska/M8230_vzorce.pdf) z [přednášky](../m8230-prednaska/).

## Zadání

### Úloha 1 – Převod mezi bázemi

Přepište do báze klesajících faktoriálových mocnin:

a) $3t^2-2t+1$,\
b) $t^3-2t^2+4t$,\
c) $2t^4-t^3+3t^2-2$,\
d) **$t^5-2t^3+t^2-3t+2$. \***

Použijeme vztah

$$
t^m=\sum_{r=0}^m
\left\{\begin{matrix}m\\r\end{matrix}\right\}t^{(r)}.
$$

Z tabulky potřebujeme

$$
t^2=t^{(2)}+t,
$$

$$
t^3=t^{(3)}+3t^{(2)}+t,
$$

$$
t^4=t^{(4)}+6t^{(3)}+7t^{(2)}+t,
$$

$$
t^5=t^{(5)}+10t^{(4)}+25t^{(3)}
+15t^{(2)}+t.
$$

### Úloha 2 – Opačný převod mezi polynomiálními bázemi

Pomocí tabulky neznaménkových Stirlingových čísel prvního druhu přepište do standardní mocninné báze $1,t,t^2,\ldots$:

a) $2t^{(4)}-3t^{(3)}+5t^{(2)}-2t+1$,\
b) **$t^{(5)}+2t^{(3)}-4t^{(2)}+3t$, \***\
c) $3t^{(5)}-2t^{(4)}+t^{(3)}-4$.

Použijte vztah

$$
t^{(m)}\textit{}
=
\sum_{r=0}^{m}
(-1)^{m-r}
\left[\begin{matrix}m\\r\end{matrix}\right]t^r.
$$

Z tabulky neznaménkových Stirlingových čísel prvního druhu dostáváme

$$
t^{(2)}=t^2-t,
\qquad
t^{(3)}=t^3-3t^2+2t,
$$

$$
t^{(4)}=t^4-6t^3+11t^2-6t,
$$

$$
t^{(5)}=t^5-10t^4+35t^3-50t^2+24t.
$$

### Úloha 3 – Neurčité sumy – základní tabulka

**Najděte obecnou antidiferenci: \***

a) $\displaystyle \sum 1$,\
b) $\displaystyle \sum (4t-3)$,\
c) $\displaystyle \sum \left(2t^{(3)}-3t^{(2)}\right)$,\
d) $\displaystyle \sum \left(3\binom{t}{2}-2\binom{t}{1}+5\right)$,\
e) $\displaystyle \sum 2^t$,\
f) $\displaystyle \sum \sin\!\left(\frac{\pi t}{2}\right)$,\
g) $\displaystyle \sum \ln\!\left(1+\frac1t\right)$, $t\ge1$,\
h) $\displaystyle \sum \frac1{t+1}$.

### Úloha 4 – Polynomy pomocí faktoriálových mocnin

Najděte antidiferenci:

a) **$\displaystyle \sum t^2$, \***\
b) $\displaystyle \sum t^3$,\
c) **$\displaystyle \sum (t^3+2t^2-t+3)$, \***\
d) $\displaystyle \sum (2t-1)^2$.

### Úloha 5 – Racionální posloupnosti

Najděte antidiferenci vhodným rozkladem na jednodušší členy:

a) **$\displaystyle \sum \frac1{t(t+1)}$, $t\ge1$, \***\
b) $\displaystyle \sum \frac{2}{t(t+2)}$, $t\ge1$,\
c) $\displaystyle \sum \frac{5}{t(t+3)}$, $t\ge1$.

### Úloha 6 – Logaritmus a harmonická čísla

Najděte obecnou antidiferenci:

a) $\displaystyle \sum \ln(t+1)$, $t\ge0$,\
b) $\displaystyle \sum \frac1{t+1}$,\
c) **$\displaystyle \sum \left(\frac1{t+1}-\frac1{t+2}\right)$. \***

### Úloha 7 – Od přírůstků k posloupnosti

Najděte posloupnost splňující danou počáteční podmínku:

a) $\Delta x(t)=4t+3$, $x(0)=-1$,\
b) **$\Delta x(t)=3^t$, $x(0)=2$, \***\
c) **$\displaystyle \Delta x(t)=\frac1{t+1}$, $x(0)=0$, \***\
d) $\Delta x(t)=t^{(2)}$, $x(1)=5$.

### Úloha 8 – Teleskopické součty jako součty diferencí

Vypočtěte:

a) **$\displaystyle \sum_{t=0}^{n-1}\bigl((t+1)^4-t^4\bigr)$, \***

b) $\displaystyle \sum_{t=m}^{n-1}\Delta\!\left(t^3-2t\right)$,

c) $\displaystyle \sum_{t=1}^{n}\ln\!\left(1+\frac1t\right)$,

d) $\displaystyle \sum_{t=0}^{n-1}(H_{t+1}-H_t)$ **\***,

e) $\displaystyle \sum_{t=m}^{n-1}
        \left[\binom{t+1}{r+1}-\binom{t}{r+1}\right]$ **\***.

Používáme

$$
\sum_{t=m}^{n-1}\Delta F(t)=F(n)-F(m).
$$

### Úloha 9 – Mocninné sumy

Vypočtěte a výsledek upravte na polynom nebo součin:

a) $\displaystyle \sum_{j=1}^{n}j$ **\***,\
b) $\displaystyle \sum_{j=1}^{n}j^2$,\
c) $\displaystyle \sum_{j=1}^{n}j^3$,\
d) $\displaystyle \sum_{j=1}^{n}j(j+1)$ **\***,\
e) $\displaystyle \sum_{j=1}^{n}(2j-1)^2$ **\***.
