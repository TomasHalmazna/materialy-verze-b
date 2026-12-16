---
title: "Závěrečný projekt: diskrétní model epidemie a hospitalizací"
description: "Projekt: věkově strukturovaný lineární diferenční model epidemie covid-19, spektrum matice přenosu, denní multiplikátor, zpožděný model hospitalizací a prognóza."
predmety: [m8230]
temata: [epidemiologicke-modely, vekove-strukturovane-modely, linearni-systemy, odhad-parametru]
typ: [projekt, notebook, data]
cas: [diskretni]
uroven: pokrocila
poradi: 15
ke-stazeni:
  - soubor: M8230_projekt_diskretni_model_student.ipynb
    popis: "Projekt – Python (.ipynb)"
  - soubor: M8230_projekt_diskretni_model_student_R.ipynb
    popis: "Projekt – R (.ipynb)"
  - soubor: M8230_projekt_diskretni_model_student.mlx
    popis: "Projekt – MATLAB (.mlx)"
  - soubor: covid_pripady_zari_rijen_2020.csv
    popis: "Data – denní počty případů (CSV)"
  - soubor: covid_nove_hospitalizace_zari_rijen_2020.csv
    popis: "Data – nová přijetí do nemocnic (CSV)"
notebook: M8230_projekt_diskretni_model_student.ipynb
autori: ["doc. RNDr. Lenka Přibylová, Ph.D."]
---

Cílem je nejen zpracování skutečných dat, ale především **formulace lineárního diferenčního modelu,
jeho spektra a denních multiplikátorů**. Kontaktní struktura vychází z Berec et al. a je pevně dána.
Při sloučení na věkové skupiny 0–64 a 65+ je připravený odhad dvou parametrů přenosu, spektrum
výsledné matice se analyzuje samostatně. Dva hospitalizační parametry se odhadnou jednoduchým
vzorcem ze cvičení. Projekt navazuje na [cvičení 13](../m8230-cviceni-13/).

| Účel | Dny |
|---|---|
| Odhad přenosu a hospitalizací | 6.–25. září 2020 |
| Známá historie volné prognózy | 21.–25. září 2020 |
| Předpověď případů | 26. září – 5. října 2020 |
| Předpověď nových hospitalizací | 3.–12. října 2020 |

## Úkoly

1. Agregace dat a zápis diferenční soustavy
2. Spektrální analýza matice přenosu $K$
3. Denní multiplikátor, spektrum a prognóza
4. Zpožděný model hospitalizací
5. Prognóza hospitalizací a interpretace

## Data

Dva CSV soubory obsahují denní počty hlášených případů $C_i(t)$ a **nových přijetí do nemocnic**
$H_i(t)$ (nikoli obsazenost lůžek) ve věkových skupinách 0–19, 20–64 a 65+. Jsou připravené ze
stejného anonymizovaného souboru ÚZIS jako cvičení 13. Datum případu je datum PCR odběru, a pokud
chybí, datum prvního příznaku; datum hospitalizace je datum jejího zahájení. Týdenní rytmus vykazování
odstraňuje kauzální sedmidenní klouzavý průměr.
