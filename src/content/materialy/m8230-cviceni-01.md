---
title: "Cvičení 1: Diskrétní modely růstu populace"
description: "Úvodní cvičení: numerické srovnání Malthusova, logistického, Bevertonova–Holtova a Rickerova modelu – časové řady, regulační funkce, explicitní vzorec, záporné hodnoty a oscilace."
predmety: [m8230]
temata: [populacni-modely, diferencni-rovnice, periodicke-orbity]
typ: [notebook]
cas: [diskretni]
uroven: zakladni
poradi: 1
ke-stazeni:
  - soubor: 1_cv_M8230_modely_rustu_python.ipynb
    popis: "Notebook – Python (.ipynb)"
  - soubor: 1_cv_M8230_modely_rustu_R.ipynb
    popis: "Notebook – R (.ipynb)"
  - soubor: 1_cv_M8230_modely_rustu_matlab.mlx
    popis: "Live Script – MATLAB (.mlx)"
notebook: 1_cv_M8230_modely_rustu_python.ipynb
reseni: {}
autori: ["doc. RNDr. Lenka Přibylová, Ph.D.", "Mgr. Lucia Kajanová", "Mgr. Tomáš Halmazňa"]
---

Úvodní cvičení – motivační příklad diskrétního dynamického modelu, práce s připravenými skripty a základní interpretace výsledků. Cvičení nemá samostatné zadání v PDF, pracuje se přímo v notebooku. K dispozici jsou varianty pro Python, R a MATLAB.

## Notebook

Notebook porovnává čtyři jednoduché diskrétní modely růstu populace – Malthusův, logistický,
Bevertonův–Holtův a Rickerův:

$$
x(t+1)=r x(t),\qquad
x(t+1)=x(t)\left(r-\frac{r-1}{K}x(t)\right),
$$

$$
x(t+1)=\frac{rKx(t)}{K+(r-1)x(t)},\qquad
x(t+1)=x(t)\exp\!\left(\left(1-\frac{x(t)}{K}\right)\ln r\right),
$$

kde $x(t)$ je velikost populace v čase $t$, $r$ růstový parametr a $K$ kapacita prostředí. Všechny
modely mají stejné počáteční podmínky i parametry. Cílem zatím není všechny pozorované jevy
matematicky vysvětlit, ale pomocí numerických experimentů objevit otázky, ke kterým se během semestru
vrátíme.

1. Definice modelů ve tvaru $x(t+1)=F(x(t))=x(t)\,g(x(t))$
2. Porovnání časových řad
3. Regulační funkce $g(x)$
4. Bevertonův–Holtův model a explicitní vzorec
5. Kdy logistický model dává zápornou hodnotu?
6. Oscilace pro větší hodnoty parametru $r$
7. Samostatný experiment
