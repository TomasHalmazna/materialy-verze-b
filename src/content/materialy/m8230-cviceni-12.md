---
title: "Cvičení 12: Nelineární systémy v epidemiologii a ekonomii"
description: "Epidemie SIS (zákon zachování a redukce dimenze), zjednodušený model HIV a účinnost léčby a Cournotův tripol."
predmety: [m8230]
temata: [nelinearni-systemy, epidemiologicke-modely, ekonomicke-modely, pevne-body-a-stabilita]
typ: [priklady, pdf]
cas: [diskretni]
uroven: pokrocila
poradi: 12
ke-stazeni:
  - soubor: M8230_12_cviceni_zadani.pdf
    popis: "Zadání cvičení (PDF)"
reseni: {}
autori: ["doc. RNDr. Lenka Přibylová, Ph.D.", "Mgr. Lucia Kajanová", "Mgr. Tomáš Halmazňa"]
---

Nelineární autonomní systémy v aplikacích – epidemie SIS se zákonem zachování a redukcí dimenze, zjednodušený model HIV a účinnost léčby a Cournotův tripol.

## Zadání

### Úloha 1 – Epidemie SIS: zákon zachování a redukce dimenze

V uzavřené populaci sledujeme podíly vnímavých $S(t)$ a infekčních $I(t)$. Infekční jedinci se po uzdravení okamžitě vracejí mezi vnímavé, takže nevzniká trvalá imunita. Jeden časový krok může představovat například týden:

$$
\begin{aligned}
S(t+1)&=S(t)-S(t)I(t)+\frac12 I(t),\\
I(t+1)&=I(t)+S(t)I(t)-\frac12 I(t).
\end{aligned}
$$

Předpokládejte $S(0),I(0)\ge0$ a $S(0)+I(0)=1$.

a) Ukažte, že $S(t)+I(t)$ je invariantní.\
b) Redukujte systém na jednu rovnici pro $I(t)$.\
c) Najděte rovnováhy 2D systému na simplexové přímce $S+I=1$ a určete jejich lokální stabilitu podél této invariantní množiny.\
d) Spočtěte Jacobiho matici v endemické rovnováze a vysvětlete, proč má jednu vlastní hodnotu rovnu $1$.

### Úloha 2 – Zjednodušený model HIV a účinnost léčby

Nechť $T(t)$ je normalizované množství zdravých cílových CD4 buněk a $I(t)$ množství infikovaných buněk. Zdravé buňky se doplňují ze zdroje, část buněk přirozeně zaniká a infekce je úměrná součinu $TI$. Léčba s účinností $u\in[0,1]$ snižuje infekční přenos o faktor $1-u$:

$$
\begin{aligned}
T(t+1)
&=
\frac54+\frac12T(t)-\frac{1-u}{2}T(t)I(t),\\
I(t+1)
&=
\frac12I(t)+\frac{1-u}{2}T(t)I(t).
\end{aligned}
$$

Jde o didakticky zjednodušený vnitrohostitelský model; jednotky jsou normalizovány tak, aby výpočty byly ruční.

a) Najděte bezinfekční rovnováhu.\
b) Spočtěte Jacobiho matici v této rovnováze.\
c) Určete, pro které hodnoty $u$ je bezinfekční rovnováha lokálně asymptoticky stabilní.\
d) Pro $u=0$ najděte kladnou rovnováhu a rozhodněte o její stabilitě.

### Úloha 3 – Cournotův tripol

Tři firmy vyrábějí homogenní výrobek. Inverzní poptávka je

$$
P=12-(q_1+q_2+q_3)
$$

a mezní náklady jsou pro jednoduchost nulové.

Každá firma v každém období předpokládá, že ostatní dvě firmy v následujícím období zachovají svou současnou produkci, a zvolí nejlepší odpověď.

a) Odvoďte reakční funkci každé firmy.\
b) Zapište trojrozměrný dynamický systém nejlepších odpovědí.\
c) Najděte symetrickou Cournotovu–Nashovu rovnováhu.\
d) Určete linearizační matici systému v této rovnováze a vypočtěte její vlastní čísla.\
e) Rozhodněte o stabilitě rovnováhy a interpretujte výsledek.
