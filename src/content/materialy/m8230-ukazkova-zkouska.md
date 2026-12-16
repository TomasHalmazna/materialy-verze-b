---
title: "Ukázková písemná zkouška"
description: "Ukázkové zadání písemné zkoušky: diference součinu, bilanční rovnice a sumace, obnovovací epidemický model a stabilita rovnováh nelineárního systému."
predmety: [m8230]
temata: [diferencni-pocet, sumacni-pocet, linearni-rovnice-vyssiho-radu, epidemiologicke-modely, nelinearni-systemy, pevne-body-a-stabilita]
typ: [priklady, pdf]
cas: [diskretni]
uroven: zakladni
poradi: 16
ke-stazeni:
  - soubor: M8230-ukazkova_zk_pis.pdf
    popis: "Ukázkové zadání zkoušky (PDF)"
reseni: {}
autori: ["doc. RNDr. Lenka Přibylová, Ph.D."]
---

Tabulka vzorců pro diferenční a sumační počet a tabulky Stirlingových čísel jsou ke stažení u [přednášky](../m8230-prednaska/).

## Zadání

Postup výpočtu zdůvodněte a výsledky upravte. Není-li uvedeno jinak, čas $t$ nabývá hodnot $0,1,2,\ldots$.

### Úloha 1

Je dána posloupnost

$$
a(t)=(t^2+1)2^t.
$$

S využitím součinového pravidla vypočtěte a co nejvíce zjednodušte

a) $\Delta a(t)$,\
b) $\Delta^2 a(t)$.

### Úloha 2

**Přenos dat.** Při testování datového přenosu se postupně zvyšuje množství přenášených dat. Zařízení přitom střídá dva pracovní režimy. Množství dat přenesených během časového intervalu mezi časy $t$ a $t+1$ je v průběhu šestisekundového experimentu popsáno modelem

$$
p(t)=6+t(t+1)+2(-1)^t,
$$

kde $t$ je čas v sekundách a $p(t)$ je množství přenesených dat v MB.

a) Sestavte bilanční rovnici s počáteční podmínkou pro celkové množství přenesených dat $D(t)$ od začátku experimentu.\
b) Pomocí sumačního počtu odvoďte explicitní předpis pro $D(t)$, který již neobsahuje sumu.\
c) Určete celkové množství dat přenesených během prvních pěti sekund experimentu.

### Úloha 3

**Obnovovací epidemický model.** Označme $C(t)$ týdenní incidenci, tj. počet nových případů infekčního onemocnění v týdnu $t$. Předpokládejme, že každý nakažený jedinec vyvolá v průměru $1/6$ nového případu v následujícím týdnu a $1/6$ nového případu o dva týdny později. Každý týden je navíc evidováno 8 importovaných případů nákazy, které se rovněž mohou podílet na dalším přenosu. Podíl vnímavých jedinců považujeme za konstantní.

V prvních dvou týdnech bylo evidováno $C(0)=5$ a $C(1)=11$ případů (počáteční hodnoty jsou zadány; bilanční vztah uvažujeme pro následující týdny).

a) Sestavte diferenční rovnici popisující vývoj incidence.\
b) Vyřešte odpovídající počáteční úlohu a řešení vyjádřete explicitně.\
c) Určete, k jaké hodnotě podle modelu dlouhodobě směřuje týdenní incidence, a výsledek interpretujte.

### Úloha 4

Je dán autonomní systém diferenčních rovnic

$$
\begin{aligned}
x(t+1)&=\frac{2x(t)}{1+y(t)},\\
y(t+1)&=\frac12 y(t)+\frac12 x(t)y(t),
\end{aligned}
$$

kde $x(t),y(t)\geq 0$.

a) Najděte všechny nezáporné rovnovážné body systému.\
b) Spočtěte Jacobiho matici zobrazení a vyhodnoťte ji v nalezených rovnováhách.\
c) Pomocí linearizace rozhodněte o lokální stabilitě všech nalezených rovnováh.
