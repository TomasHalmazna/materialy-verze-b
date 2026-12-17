---
title: "Cvičení 11: Nelineární systémy a interakce populací"
description: "Model hostitel–parazit, populace se dvěma životními stadii a parametrická konkurence: rovnováhy, Jacobiho matice, Juryho podmínky a lokální stabilita."
predmety: [m8230]
temata: [nelinearni-systemy, interakce-populaci, pevne-body-a-stabilita]
typ: [priklady, pdf]
cas: [diskretni]
uroven: pokrocila
poradi: 11
ke-stazeni:
  - soubor: M8230_11_cviceni_zadani.pdf
    popis: "Zadání cvičení (PDF)"
reseni: {}
autori: ["doc. RNDr. Lenka Přibylová, Ph.D.", "Mgr. Lucia Kajanová", "Mgr. Tomáš Halmazňa"]
---

Nelineární autonomní systémy v populační dynamice – hostitel a parazit, dvě životní stadia s hustotně závislým přírůstkem mladých jedinců a parametrická konkurence.

## Zadání

### Úloha 1 – Hostitel a parazit

Nechť $H(t)$ je hustota hostitelského druhu a $P(t)$ hustota parazitického druhu. Faktor $1/(1+P)$ představuje podíl hostitelů unikajících napadení a $1/(1+H)$ hustotní regulaci hostitele. Uvažujte model

$$
\begin{aligned}
H(t+1)&=\frac{6H(t)}{(1+H(t))(1+P(t))},\\
P(t+1)&=\frac{3H(t)P(t)}{1+P(t)}.
\end{aligned}
$$

a) Najděte kladnou koexistenční rovnováhu.\
b) Spočtěte Jacobiho matici v této rovnováze.\
c) Pomocí Juryho podmínek nebo spočtením multiplikátorů rozhodněte o stabilitě.\
d) Určete, zda je lokální chování v blízkosti koexistence oscilační.

### Úloha 2 – Dvě životní stadia s hustotně závislým přírůstkem mladých jedinců

Uvažujte populaci rozdělenou na mladé jedince $J(t)$ a dospělce $A(t)$. Dospělci produkují mladé jedince, ale jejich přírůstek se při vysoké hustotě dospělců zpomaluje. Polovina mladých jedinců dospěje a polovina dospělců přežije:

$$
\begin{aligned}
J(t+1)&=\frac{2A(t)}{1+A(t)},\\
A(t+1)&=\frac12J(t)+\frac12A(t).
\end{aligned}
$$

a) Najděte nezáporné rovnováhy.\
b) Spočtěte Jacobiho matici v kladné rovnováze.\
c) Rozhodněte o stabilitě kladné rovnováhy.\
d) Interpretujte záporný determinant linearizační matice.

### Úloha 3 – Parametrická konkurence

Dva ekologicky podobné druhy mají stejnou vlastní hustotní regulaci. Parametr $\alpha$ měří relativní sílu mezidruhové konkurence vůči konkurenci uvnitř druhu. Uvažujte model

$$
\begin{aligned}
x(t+1)&=x(t)\bigl(2-x(t)-\alpha y(t)\bigr),\\
y(t+1)&=y(t)\bigl(2-\alpha x(t)-y(t)\bigr),
\end{aligned}
\qquad 0<\alpha<1.
$$

a) Najděte symetrickou koexistenční rovnováhu.\
b) Určete linearizační matici v této rovnováze.\
c) Najděte vlastní čísla bez řešení kvadratické rovnice.\
d) Rozhodněte o stabilitě a interpretujte význam podmínky $\alpha<1$.
