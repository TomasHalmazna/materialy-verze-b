---
title: "Cvičení 10: Nelineární populační modely a pavučinový diagram"
description: "Rickerův, Hassellův a Gompertzův model: invariance, rovnováhy, multiplikátor a lokální stabilita. Grafická iterace pomocí pavučinového (cobweb) diagramu v notebooku."
predmety: [m8230]
temata: [populacni-modely, pevne-body-a-stabilita, diferencni-rovnice]
typ: [priklady, pdf, notebook]
cas: [diskretni]
uroven: pokrocila
poradi: 10
ke-stazeni:
  - soubor: M8230_10_cviceni_zadani.pdf
    popis: "Zadání cvičení (PDF)"
  - soubor: M8230_cv_10_cobweb_python.ipynb
    popis: "Notebook – Python (.ipynb)"
  - soubor: M8230_cv_10_cobweb_R.ipynb
    popis: "Notebook – R (.ipynb)"
  - soubor: M8230_cv_10_cobweb_matlab.mlx
    popis: "Live Script – MATLAB (.mlx)"
notebook: M8230_cv_10_cobweb_python.ipynb
reseni: {}
autori: ["doc. RNDr. Lenka Přibylová, Ph.D.", "Mgr. Lucia Kajanová", "Mgr. Tomáš Halmazňa"]
---

Nelineární autonomní rovnice prvního řádu na populačních modelech – Rickerův model rybí populace, Hassellův model hustotní regulace a Gompertzův typ růstu – a grafická iterace pomocí pavučinového diagramu. K dispozici jsou varianty pro Python, R a MATLAB.

## Zadání

### Úloha 1 – Rickerův model rybí populace

Nechť $N(t)$ je počet dospělých ryb na počátku reprodukční sezóny. Při nízké hustotě je počet potomků přibližně exponenciálně rostoucí, ale vysoká hustota snižuje jejich přežívání. Rickerův model zapisujeme ve tvaru

$$
N(t+1)
=
N(t)\exp\!\left(
r\left(1-\frac{N(t)}{K}\right)
\right),
\qquad r>0,\quad K>0.
$$

a) Ukažte, že $[0,\infty)$ je pozitivně invariantní.\
b) Najděte rovnováhy.\
c) Určete lokální stabilitu kladné rovnováhy v závislosti na $r$.\
d) Interpretujte rozdíl mezi případy pro různá kladná $r$.

### Úloha 2 – Hassellův model hustotní regulace

U hmyzu nebo jiných druhů s nepřekrývajícími se generacemi lze hustotní závislost popsat také racionální funkcí. Uvažujte zjednodušený Hassellův model

$$
x(t+1)=\frac{4x(t)}{(1+x(t))^2},
\qquad x(t)\ge0.
$$

a) Ověřte, že pro každé $x\ge0$ platí $0\le x(t+1)\le1$.\
b) Najděte biologicky přípustné rovnováhy.\
c) Určete jejich lokální stabilitu.\
d) Porovnejte tento model s logistickou rovnicí z hlediska nezápornosti.

### Úloha 3 – Gompertzův typ růstu

Nechť $N(t)>0$ je velikost populace a $K>0$ její charakteristická rovnovážná velikost. V Gompertzově typu regulace působí hustota přes logaritmus relativní velikosti:

$$
N(t+1)
=
N(t)\exp\!\left(
r\ln\frac{K}{N(t)}
\right),
\qquad 0<r<1.
$$

a) Upravte rovnici na mocninný tvar.

b) Najděte kladnou rovnováhu.

c) Určete její multiplikátor.

d) Položte

$$
z(t)=\ln\frac{N(t)}{K}
$$

a ukažte, že odchylka v logaritmické škále splňuje lineární diferenční rovnici.

### Úloha 4 – Cobweb diagram a porovnání modelů

Pro Rickerův model položte

$$
K=1,\qquad r=\frac32,\qquad N(0)=0.2.
$$

Načrtněte grafy

$$
y=g(x),\qquad y=x
$$

a několik kroků grafické iterace.

Zopakujte postup alespoň schematicky pro Hassellův model a porovnejte chování obou modelů v okolí kladné rovnováhy.

## Notebook: cobweb diagram – dvě populační mapy

Cílem je sestrojit cobweb diagram a porovnat chování iterací
Rickerova modelu s $K=1$, $r=3/2$, $x_0=0.2$ a Hassellova modelu $g_H(x)=\frac{4x}{(1+x)^2}$.
Doplňují se modelové funkce a vykreslení jednotlivých kroků iterace; potom se porovná, jak se
posloupnosti blíží k rovnováze $x^*=1$.
