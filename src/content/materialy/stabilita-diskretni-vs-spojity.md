---
title: "Stabilita rovnováhy: diskrétní vs. spojitý čas"
description: "Srovnání podmínek stability a typů bifurkací pro diferenční a diferenciální rovnice. Interaktivně: jak Eulerova metoda s velkým krokem změní stabilní logistickou rovnici v chaotické zobrazení."
predmety: [m8230, m9bcf, spojite-modely]
temata: [pevne-body-a-stabilita, bifurkace, chaos]
typ: [vyklad, interaktivni]
cas: [diskretni, spojity]
uroven: zakladni
autori: [doplnit]
aktualizovano: 2026-12-01
---

## Stejné otázky, jiné odpovědi

Rovnovážný stav (pevný bod) a jeho stabilita jsou pojmy společné pro modely v diskrétním i spojitém čase.
Liší se ale podmínky, protože v diskrétním čase rozhoduje **násobení** odchylky v každém kroku,
kdežto ve spojitém čase **rychlost** její změny.

| | diskrétní čas: $x_{n+1} = f(x_n)$ | spojitý čas: $\dot x = g(x)$ |
|---|---|---|
| rovnováha | $f(x^*) = x^*$ | $g(x^*) = 0$ |
| linearizace | $\xi_{n+1} = f'(x^*)\,\xi_n$ | $\dot \xi = g'(x^*)\,\xi$ |
| stabilita (1D) | $\lvert f'(x^*) \rvert < 1$ | $g'(x^*) < 0$ |
| stabilita (soustavy) | vlastní čísla uvnitř jednotkového kruhu | vlastní čísla v levé polorovině |
| sedlo-uzel | multiplikátor $+1$ | vlastní číslo $0$ |
| zdvojení periody | multiplikátor $-1$ | *(v 1D nemá obdobu)* |
| Neimarkova–Sackerova / Hopfova | dvojice multiplikátorů na jednotkové kružnici | dvojice vlastních čísel na imaginární ose |
| chaos | možný už v dimenzi 1 | vyžaduje dimenzi alespoň 3 |

## Most mezi oběma světy: Eulerova metoda

Logistickou diferenciální rovnici $\dot x = x(1 - x)$ diskretizujeme Eulerovou metodou s krokem $h$:

$$
x_{n+1} = x_n + h\,x_n(1 - x_n) =: f_h(x_n).
$$

Pro rovnováhu $x^* = 1$ je $g'(1) = -1 < 0$ (spojitý model je stabilní), ale $f_h'(1) = 1 - h$.
Diskrétní model je tedy stabilní jen pro $0 < h < 2$ a pro větší $h$ prochází stejnou kaskádou zdvojení periody
jako logistické zobrazení (substitucí $y = \frac{h}{1+h}\,x$ dostaneme přesně $y_{n+1} = (1+h)\,y_n (1 - y_n)$).

<euler-logisticka h="0.5"></euler-logisticka>

Hranice $h = \sqrt 6 \approx 2{,}449$ odpovídá $r = 1 + h = 1 + \sqrt 6$, kde se u logistického zobrazení zdvojuje cyklus periody 2.
