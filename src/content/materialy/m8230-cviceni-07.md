---
title: "Cvičení 7: Lineární diferenční rovnice prvního řádu"
description: "Homogenní a nehomogenní rovnice s konstantními i proměnnými koeficienty, stabilita, rezonance, variace konstant a aplikace: spoření, radioaktivní rozpad, splácení úvěru. Notebook: iterace versus explicitní řešení a hra se stabilitou."
predmety: [m8230]
temata: [linearni-rovnice-prvniho-radu, pevne-body-a-stabilita, ekonomicke-modely]
typ: [priklady, pdf, notebook]
cas: [diskretni]
uroven: zakladni
poradi: 7
ke-stazeni:
  - soubor: M8230_7_cviceni_zadani.pdf
    popis: "Zadání cvičení (PDF)"
  - soubor: M8230_7_cviko_linearni_diferencni_rovnice_python.ipynb
    popis: "Notebook – Python (.ipynb)"
  - soubor: M8230_7_cviko_linearni_diferencni_rovnice_studenti_R.ipynb
    popis: "Notebook – R (.ipynb)"
  - soubor: M8230_7_cviko_linearni_diferencni_rovnice_matlab.mlx
    popis: "Live Script – MATLAB (.mlx)"
notebook: M8230_7_cviko_linearni_diferencni_rovnice_python.ipynb
reseni: {}
autori: ["doc. RNDr. Lenka Přibylová, Ph.D.", "Mgr. Lucia Kajanová", "Mgr. Tomáš Halmazňa"]
---

Homogenní a nehomogenní lineární rovnice prvního řádu, stabilita a krajní případy, proměnné koeficienty, rezonance, variace konstant a aplikace – pravidelné spoření, radioaktivní rozpad a splácení úvěru. K dispozici jsou varianty pro Python, R a MATLAB.

## Zadání

### Úloha 1 – Homogenní rovnice s konstantním koeficientem

Vyřešte počáteční úlohu

$$
x(t+1)=-\frac23 x(t),
\qquad
x(0)=9.
$$

Popište chování řešení pro $t\to\infty$.

### Úloha 2 – Nehomogenní rovnice s konstantními koeficienty

Vyřešte počáteční úlohy a určete jejich rovnovážná řešení:

a)

$$
x(t+1)=2x(t)+3,
\qquad
x(0)=1,
$$

b)

$$
x(t+1)=-\frac12x(t)+3,
\qquad
x(0)=0.
$$

### Úloha 3 – Stabilita a krajní případy

Uvažujte rovnici

$$
x(t+1)=ax(t)+3,
\qquad a\in\mathbb{R}.
$$

Určete rovnováhu a diskutujte její stabilitu v závislosti na parametru $a$. Zvlášť diskutujte případy $a=1$ a $a=-1$.

### Úloha 4 – Proměnné koeficienty – homogenní rovnice

Vyřešte počáteční úlohu

$$
x(t+1)=2\frac{t+1}{t+2}x(t),
\qquad
x(0)=1.
$$

### Úloha 5 – Nekonstantní pravá strana a rezonance

Vyřešte počáteční úlohu

$$
x(t+1)=2x(t)+2^t,
\qquad
x(0)=0.
$$

### Úloha 6 – Rozpoznání diference součinu

Vyřešte počáteční úlohu

$$
(t+2)x(t+1)-(t+1)x(t)=2t+3,
\qquad
x(0)=1.
$$

### Úloha 7 – Variace konstant

Vyřešte metodou variace konstant počáteční úlohu

$$
x(t+1)=\frac{t+1}{t+2}x(t)+\frac1{t+2},
\qquad
x(0)=0.
$$

### Úloha 8 – Variace konstant – složitější příklad $\star$

Vyřešte metodou variace konstant počáteční úlohu

$$
x(t+1)=(t+1)x(t)+(t+2)!,
\qquad
x(0)=1.
$$

**Aplikace**

### Úloha 9 – Pravidelné spoření

Na konci každého roku uložíme $2000$ Kč, roční úroková sazba je $4\,\%$. Na počátku je zůstatek nulový; úrok se připisuje před dalším vkladem.

Sestavte diferenční rovnici a určete, kolik bude na účtu bezprostředně po desátém vkladu.

### Úloha 10 – Radioaktivní rozpad

Poločas rozpadu radioaktivní látky je $1600$ let a počáteční hmotnost je $100$ g.

Sestavte roční diferenční rovnici a určete hmotnost látky po $500$ letech.

### Úloha 11 – Splácení úvěru

Dluh na počátku činí $120\,000$ Kč, měsíční úroková sazba je $1\,\%$ a na konci každého měsíce splácíme nejvýše $5000$ Kč.

Sestavte diferenční rovnici a určete, ve kterém měsíci bude úvěr doplacen a jak velká bude poslední splátka.

## Notebook

Samostatný notebook se dvěma aktivitami. Nejprve vždy zkuste úlohu vyřešit **analyticky**, notebook
potom slouží k numerickému výpočtu, vizualizaci a kontrole závěrů. V kódu se doplňují místa označená
`TODO`.

1. **Iterace versus explicitní řešení** pro počáteční úlohu $x(t+1)=\frac12 x(t)+2$, $x(0)=1$ –
   rovnovážné a explicitní řešení, srovnání s rekurzivním výpočtem.
2. **Hra se stabilitou** pro rovnici $x(t+1)=a\,x(t)+3$ – předpověď a numerické ověření chování
   řešení pro $a=0.5,\ -0.5,\ -1,\ 1,\ 1.2,\ -1.2$.
