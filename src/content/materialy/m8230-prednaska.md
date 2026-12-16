---
title: "Přednáška: Diskrétní deterministické modely"
description: "Slidy k celé přednášce: diferenční a sumační počet, lineární rovnice a systémy, nelineární rovnice a systémy a aplikace v populační dynamice, ekonomii, genetice a epidemiologii. K tomu tabulka vzorců, Stirlingova čísla a dva notebooky."
predmety: [m8230]
temata: [diferencni-pocet, sumacni-pocet, diferencni-rovnice, linearni-rovnice-prvniho-radu, linearni-rovnice-vyssiho-radu, linearni-systemy, vekove-strukturovane-modely, pevne-body-a-stabilita, periodicke-orbity, chaos, nelinearni-systemy, populacni-modely, diskretizace, ekonomicke-modely, populacni-genetika, epidemiologicke-modely, odhad-parametru]
typ: [vyklad, pdf, notebook]
cas: [diskretni, spojity]
uroven: zakladni
poradi: 0
ke-stazeni:
  - soubor: M8230_slidy.pdf
    popis: "Slidy k přednášce (PDF)"
  - soubor: M8230_vzorce.pdf
    popis: "Tabulka vzorců – diferenční a sumační počet (PDF)"
  - soubor: M8230-Stirlingova_cisla.pdf
    popis: "Stirlingova čísla – převody mocnin (PDF)"
  - soubor: M8230_elektrina_prednaska_python.ipynb
    popis: "Notebook – elektroměr a sumace per partes (Python)"
  - soubor: M8230_Ricker_logaritmicka_diference.ipynb
    popis: "Notebook – Rickerův model a logaritmická diference (Python)"
notebook: [M8230_elektrina_prednaska_python.ipynb, M8230_Ricker_logaritmicka_diference.ipynb]
autori: ["doc. RNDr. Lenka Přibylová, Ph.D."]
---

Slidy k přednášce předmětu M8230 (doc. RNDr. Lenka Přibylová, Ph.D., 2026). Ke slidům patří
jednostránková tabulka vzorců pro diferenční a sumační počet a tabulky Stirlingových čísel pro převody
mezi mocninami a faktoriálovými mocninami.

## Cíl předmětu

Předmět poskytuje základní přehled o teorii diferenčních rovnic a jejich využití při tvorbě diskrétních
deterministických modelů. Studenti budou řešit základní typy lineárních diferenčních rovnic, pracovat
s rovnicemi transformovatelnými na lineární a používat kvalitativní metody pro autonomní rovnice
a systémy. Důraz bude kladen na aplikace v biologii, epidemiologii, demografii a ekonomii a na
badatelské miniprojekty.

## 1. Úvod: diskrétní čas a deterministický model

Proč diferenční rovnice a jak od procesu dojít k rovnici. Motivační příklady – složené úročení, rozdělení roviny přímkami, Hanojské věže, schody a Fibonacciho růstový model. Populační bilance v diskrétním čase: Malthusovský model a kde selhává, hustotně závislý růst, tři volby regulační funkce a diskrétní logistický model.

[Otevřít slidy od strany 5 ↗](M8230_slidy.pdf#page=5)

## 2. Základy diferenčního a sumačního počtu

Posloupnost jako funkce diskrétního času, operátor posunu a diference vpřed, pravidla diference součinu a podílu (řetězové pravidlo neplatí), vyšší diference a binomická formule. Faktoriálové a binomické polynomy, diskrétní Bolzanova, Rolleova a Lagrangeova věta, Stolzova–Cesàrova věta. Sumace jako diskrétní integrace, základní věta diferenčního počtu, Eulerova metoda, neurčitá sumace, sumace per partes, Stirlingova čísla a mocninné sumy, harmonická čísla.

[Otevřít slidy od strany 28 ↗](M8230_slidy.pdf#page=28)

## 3. Diferenční rovnice prvního řádu

Obecná diferenční rovnice a její řád, řešení a počáteční úloha, dopředná existence a jednoznačnost, dopředný a zpětný vývoj. Homogenní a nehomogenní lineární rovnice, struktura množiny řešení, metoda variace konstant, konstantní koeficienty a posun vzhledem k rovnováze. Modely: Malthusovský růst, opakované dávkování a pravidelné spoření.

[Otevřít slidy od strany 65 ↗](M8230_slidy.pdf#page=65)

## 4. Lineární rovnice vyššího řádu

Lineární rovnice řádu $k$, lineární operátor a superpozice, dimenze prostoru řešení, fundamentální systém řešení a Casoratián. Charakteristická rovnice – různé, násobné a komplexní kořeny (oscilace) a kvalitativní chování; Fibonacciho posloupnost a Binetův vzorec. Metoda neurčitých koeficientů bez rezonance a s rezonancí, převod rovnice na systém prvního řádu.

[Otevřít slidy od strany 90 ↗](M8230_slidy.pdf#page=90)

## 5. Lineární systémy prvního řádu

Systémy s více stavovými veličinami, počáteční úloha, princip superpozice, fundamentální a evoluční matice, nehomogenní systém a variace konstant. Leslieho model věkově strukturované populace – dominantní vlastní hodnota a stabilní věková struktura. Diagonalizovatelná matice (příklad přesunu vkladů mezi dvěma bankami), Jordanův blok, komplexní vlastní čísla jako rotace a škálování, stabilita a jednotková kružnice, přehled dvourozměrných režimů.

[Otevřít slidy od strany 116 ↗](M8230_slidy.pdf#page=116)

## 6. Nelineární autonomní rovnice 1. řádu

Iterace zobrazení, invariantní interval, rovnovážný bod, kontrakce a globální přitažlivost, pavučinový diagram. Stabilita a atraktivita rovnováhy, linearizace a lokální kritérium stability (příklad Rickerova zobrazení, hraniční případy $\lambda=\pm1$). Periodické body a cykly a jejich stabilita, atraktor a oblast přitažlivosti (silný Alleeho efekt), logistické zobrazení a vznik 2-cyklu při $r=3$.

[Otevřít slidy od strany 153 ↗](M8230_slidy.pdf#page=153)

## 7. Nelineární autonomní systémy

Fázový prostor, trajektorie a diskrétní fázový portrét, pozitivně invariantní množina, Jacobiho matice, kontrakce ve více rozměrech, rovnovážné body a křivky nulového přírůstku, Brouwerova věta. Linearizace a věta o lokální stabilitě, stopa a determinant, Juryho podmínky a stabilní trojúhelník. Opožděný logistický model jako systém, cyklus a matice monodromie.

[Otevřít slidy od strany 182 ↗](M8230_slidy.pdf#page=182)

## 8. Aplikace I: spojité a diskrétní modelování růstu

Tři významy diskrétního času, růstové multiplikátory $g(x)$ a funkce $F(x)=xg(x)$. Logaritmus růstového multiplikátoru a logaritmická diference jako diagnostika růstového modelu a nástroj odhadu parametrů z dat. Linearizace a explicitní řešení Bevertonova–Holtova modelu, explicitní řešení logistického zobrazení pro $r=2$ a $r=4$ a logistický chaos. Eulerovy metody (explicitní, semiimplicitní a implicitní krok), velikost kroku a numericky vytvořené oscilace, Gompertzův model a příprava na cvičení se sezónním Bevertonovým–Holtovým modelem.

[Otevřít slidy od strany 215 ↗](M8230_slidy.pdf#page=215)

## 9. Aplikace II: ekonomie, genetika a epidemiologie

Ekonomické modely: pavučinový model trhu a dynamický Cournotův duopol. Genetické modely: Hardyho–Weinbergův zákon, selekce (směrová selekce, výhoda a nevýhoda heterozygota, srpkovitá anémie a malárie), mutace a selekčně-mutační rovnováha; evoluční hry, replikační dynamika a hra jestřáb–holubice. Epidemiologicko-demografické modely: diskrétní SIRS a SEIRS, reprodukční číslo, obnovovací model denní incidence, věkově strukturovaný obnovovací model se spektrálním prahem a věkově specifické hospitalizace.

[Otevřít slidy od strany 257 ↗](M8230_slidy.pdf#page=257)

## 10. Model a data

Model a data jako tři různé úlohy, rekonstrukce a predikce v obnovovacím modelu, odhad parametrů se známým i neznámým explicitním řešením, počáteční stav jako další parametr, lineární fit metodou nejmenších čtverců, vážená rezidua a práce s reálnými daty.

[Otevřít slidy od strany 367 ↗](M8230_slidy.pdf#page=367)

## Notebooky k přednášce

- **Elektroměr a proměnlivá cena elektřiny** (k sumačnímu počtu) – jednoduchý model spotřeby elektřiny
  propojuje kumulativní stav elektroměru $E(t)$, denní spotřebu $c(t)=\Delta E(t)$, cenu elektřiny
  $p(t)$ a celkovou cenu $R=\sum_{t=0}^{19}p(t)\Delta E(t)$; výpočet se provede přímo i pomocí
  sumace per partes.
- **Rickerův model: přímka skrytá v populačních datech** (k Aplikacím I) – pro Rickerův model
  $x(t+1)=x(t)\,r^{1-x(t)/K}$ je logaritmická diference $\Delta\ln x(t)=\ln r-\frac{\ln r}{K}x(t)$
  lineární funkcí $x(t)$. Notebook z ní regresí odhadne $r$ a $K$ ze simulovaných dat a zkoumá, co se
  změní, když růst populace kolísá. Používá jen NumPy a Matplotlib a funguje v Jupyteru i v Google Colabu.
