---
title: Bifurkační diagram a zdvojování periody
description: "Interaktivní bifurkační diagram logistického zobrazení s přibližováním. Kaskáda zdvojení periody, Feigenbaumova konstanta a okna periodicity."
predmety: [m9bcf, m8230]
temata: [bifurkace, periodicke-orbity, chaos]
typ: [interaktivni, vyklad]
cas: [diskretni]
uroven: pokrocila
autori: [doplnit]
aktualizovano: 2026-12-01
---

## Kaskáda zdvojení periody

Při $r = r_1 = 3$ ztrácí pevný bod logistického zobrazení stabilitu (multiplikátor prochází hodnotou $-1$)
a vzniká stabilní cyklus periody 2 – **bifurkace zdvojení periody** (flip). Při dalším zvyšování $r$
se perioda opakovaně zdvojuje v hodnotách $r_k$, které se hromadí v bodě $r_\infty \approx 3{,}569\,946$.
Poměry vzdáleností konvergují k **Feigenbaumově konstantě**

$$
\delta = \lim_{k\to\infty} \frac{r_k - r_{k-1}}{r_{k+1} - r_k} \approx 4{,}669\,201 ,
$$

která je univerzální pro celou třídu unimodálních zobrazení.

| $k$ | perioda | $r_k$ |
|---|---|---|
| 1 | 1 → 2 | $3$ |
| 2 | 2 → 4 | $1 + \sqrt 6 \approx 3{,}449\,490$ |
| 3 | 4 → 8 | $\approx 3{,}544\,090$ |
| 4 | 8 → 16 | $\approx 3{,}564\,407$ |
| $\infty$ | začátek chaosu | $\approx 3{,}569\,946$ |

## Interaktivní diagram

Pro každé $r$ necháme odeznít přechodový děj a poté vykreslíme stovky dalších iterací; tmavší barva znamená,
že trajektorie danou oblast navštěvuje častěji. Tažením vyberte obdélník, který chcete přiblížit.
Předvolba „Kopie uvnitř okna“ ukazuje zmenšenou kopii celého diagramu uvnitř okna periody 3.

<bifurkacni-diagram rmin="2.8" rmax="4"></bifurkacni-diagram>

## Otázky k zamyšlení

1. Proč je v bodech $r_k$ multiplikátor příslušného cyklu roven $-1$?
2. Okno periody 3 začíná v $r = 1 + \sqrt 8$. Jakou bifurkací cyklus periody 3 vzniká?
3. Podle Šarkovského věty plyne z existence cyklu periody 3 existence cyklů všech period. Proč je přesto ve většině okna vidět jen perioda 3?

Souvisí: [Ljapunovův exponent](../ljapunovuv-exponent/) – jeho znaménko odpovídá periodickým oknům a chaotickým oblastem v diagramu.
