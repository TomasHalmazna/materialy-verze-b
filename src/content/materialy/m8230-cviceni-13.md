---
title: "Cvičení 13: COVID-19 – věkové skupiny a školy"
description: "Obnovovací model se třemi věkovými skupinami, kontaktní matice a spektrální práh, hospitalizace, odhad parametrů ze srpnových dat 2020, jednokroková rekonstrukce a volná prognóza. Notebooky obsahují celý postup včetně výsledků."
predmety: [m8230]
temata: [epidemiologicke-modely, vekove-strukturovane-modely, odhad-parametru, linearni-systemy]
typ: [notebook, data]
cas: [diskretni]
uroven: pokrocila
poradi: 13
ke-stazeni:
  - soubor: M8230_cviceni_3vekove_reseni.ipynb
    popis: "Notebook – Python (.ipynb)"
  - soubor: M8230_cviceni_3vekove_reseni_R.ipynb
    popis: "Notebook – R (.ipynb)"
  - soubor: M8230_cviceni_3vekove_reseni.mlx
    popis: "Live Script – MATLAB (.mlx)"
  - soubor: covid_denne.csv
    popis: "Denní počty případů podle věkových skupin (CSV)"
  - soubor: covid_model.csv
    popis: "Vyhlazené hodnoty pro výpočty (CSV)"
  - soubor: covid_ukazka_100.csv
    popis: "Ukázka 100 anonymizovaných záznamů (CSV)"
notebook: M8230_cviceni_3vekove_reseni.ipynb
autori: ["doc. RNDr. Lenka Přibylová, Ph.D.", "Mgr. Lucia Kajanová", "Mgr. Tomáš Halmazňa"]
---

Tři věkové skupiny, pětidenní generační profil, kontaktní matice podle Berec et al. Cílem je
poznat původ dat, sestavit obnovovací model se třemi věkovými skupinami, odhadnout srpnové parametry
a spočítat jak jednokrokovou rekonstrukci, tak volnou předpověď pro září 2020. Cvičení připravuje
[závěrečný projekt](../m8230-zaverecny-projekt/). K dispozici jsou varianty pro Python, R a MATLAB.

## Program

1. Odkud se vzala data
2. Matematický model a spektrální práh – kontaktní matice podobně jako na přednášce
3. Hospitalizace – oddělená vrstva modelu
4. Srpen 2020: odhad parametrů z dat metodou nejmenších čtverců
5. Jednokroková rekonstrukce
6. Volná prognóza 6.–15. září ze srpnového modelu
7. Školní kontakty – ukázka se srpnovými koeficienty

## Data

Podklady pocházejí z anonymizované datové sady ÚZIS pro prediktivní modelování epidemie covid-19.

- `covid_ukazka_100.csv` – ukázka **100 skutečných řádků** původního souboru; každý řádek je jeden
  evidovaný případ s věkovou kategorií `0-19`, `20-64`, `65+` a několika daty. Součty ukázky **nejsou**
  celkovými počty případů v ČR.
- `covid_denne.csv` – denní počty případů podle věkových skupin z úplného souboru.
- `covid_model.csv` – vyhlazené hodnoty pro výpočty (kauzální sedmidenní klouzavý průměr: aktuální
  den a šest předchozích dnů).

## Notebook

Notebook prochází celý program cvičení včetně výsledků výpočtů. Náhled níže je Python verze.
