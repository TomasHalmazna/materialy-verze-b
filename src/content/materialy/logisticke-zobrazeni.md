---
title: Logistické zobrazení a pavučinový diagram
description: "Interaktivní průzkum iterací logistického zobrazení: pevné body, jejich stabilita, cykly a cesta k chaosu."
predmety: [m8230, m9bcf]
temata: [diferencni-rovnice, pevne-body-a-stabilita, periodicke-orbity]
typ: [interaktivni, vyklad]
cas: [diskretni]
uroven: zakladni
autori: [doplnit]
aktualizovano: 2026-12-01
---

## Model

Logistické zobrazení je nejjednodušší nelineární model populace v diskrétním čase:

$$
x_{n+1} = f_r(x_n) = r\,x_n\,(1 - x_n), \qquad x_n \in [0, 1],\; r \in [0, 4].
$$

**Pevné body** splňují $f_r(x^*) = x^*$, tedy $x^* = 0$ a pro $r > 1$ také $x^* = 1 - 1/r$.
Pevný bod je (hyperbolicky) **stabilní**, pokud pro **multiplikátor** platí $|f_r'(x^*)| < 1$.
Protože $f_r'(x) = r(1 - 2x)$, dostáváme $f_r'(0) = r$ a $f_r'(1 - 1/r) = 2 - r$.
Netriviální pevný bod je tedy stabilní právě pro $1 < r < 3$.

## Vyzkoušejte

Pavučinový (cobweb) diagram znázorňuje iterace graficky: z bodu $x_n$ jdeme svisle ke grafu $f_r$
a pak vodorovně k diagonále $y = x$, čímž získáme $x_{n+1}$. Plný zelený bod je stabilní pevný bod, prázdný nestabilní.

<pavucinovy-diagram r="2.8" x0="0.1" n="40"></pavucinovy-diagram>

## Co pozorovat

1. Pro $1 < r < 3$ konvergují iterace k $x^* = 1 - 1/r$. Kdy monotonně a kdy s oscilacemi? (Souvisí se znaménkem $f_r'(x^*)$.)
2. Nastavte $r = 3{,}2$. Iterace se ustálí na **cyklu periody 2** – v pavučinovém diagramu vznikne obdélník.
3. Pro $r = 3{,}5$ najdete cyklus periody 4, pro $r = 3{,}83$ cyklus periody 3.
4. Pro $r = 4$ se trajektorie chová chaoticky. Změňte $x_0$ o $0{,}01$ a porovnejte časové řady.

Pokračování: [Bifurkační diagram a zdvojování periody](../bifurkacni-diagram/).
