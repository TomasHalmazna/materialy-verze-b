---
title: "Cvičení 9: Rovnice vyššího řádu a lineární systémy"
description: "Rovnice třetího řádu, sestavení rovnice z řešení nebo z prvních členů, polynomiální pravá strana a lineární systémy: diagonalizace, Jordanův blok, rotace a škálování, převody mezi rovnicí a systémem."
predmety: [m8230]
temata: [linearni-rovnice-vyssiho-radu, linearni-systemy]
typ: [priklady, pdf]
cas: [diskretni]
uroven: zakladni
poradi: 9
ke-stazeni:
  - soubor: M8230_9_cviceni_zadani.pdf
    popis: "Zadání cvičení (PDF)"
reseni: {}
autori: ["doc. RNDr. Lenka Přibylová, Ph.D.", "Mgr. Lucia Kajanová", "Mgr. Tomáš Halmazňa"]
---

Lineární rovnice vyššího řádu (rovnice třetího řádu, sestavení rovnice ze známého řešení nebo z prvních členů posloupnosti, polynomiální pravá strana) a lineární systémy prvního řádu (diagonalizovatelná symetrická matice, Jordanův blok, rotace a škálování, převod rovnice druhého řádu na systém a zpět, trojúhelníkový a nehomogenní diagonální systém).

## Zadání

### Úloha 1 – Rovnice třetího řádu

Vyřešte

$$
x(t+3)-2x(t+2)-x(t+1)+2x(t)=0,
$$

$$
x(0)=2,\qquad x(1)=5,\qquad x(2)=5.
$$

### Úloha 2 – Od řešení k rovnici

Najděte lineární homogenní diferenční rovnici druhého řádu s konstantními koeficienty, jejímž řešením je

$$
x(t)=2^t+3(-1)^t.
$$

### Úloha 3 – Od několika členů k rovnici

Posloupnost začíná

$$
1,\ 4,\ 10,\ 22,\ 46,\ldots
$$

a předpokládáme, že splňuje homogenní lineární rovnici druhého řádu

$$
x(t+2)=a\,x(t+1)+b\,x(t).
$$

Určete $a,b$ a poté explicitní vzorec pro $x(t)$.

### Úloha 4 – Polynomiální pravá strana bez rezonance

Vyřešte

$$
x(t+2)-5x(t+1)+6x(t)=2t+1,
$$

$$
x(0)=3,\qquad x(1)=4.
$$

### Úloha 5 – Polynomiální pravá strana a dvojnásobný kořen $1$

Vyřešte

$$
x(t+2)-2x(t+1)+x(t)=6t+6,
\qquad x(0)=1,\quad x(1)=2.
$$

### Úloha 6 – Diagonalizovatelná symetrická matice

Vyřešte

$$
X(t+1)=
\begin{pmatrix}
3&1\\
1&3
\end{pmatrix}
X(t),
\qquad
X(0)=
\begin{pmatrix}1\\0\end{pmatrix}.
$$

### Úloha 7 – Jordanův blok velikosti $2$

Vyřešte

$$
X(t+1)=
\begin{pmatrix}
2&1\\
0&2
\end{pmatrix}
X(t),
\qquad
X(0)=
\begin{pmatrix}0\\1\end{pmatrix}.
$$

### Úloha 8 – Rotace a škálování

Vyřešte

$$
X(t+1)=
\begin{pmatrix}
0&-2\\
2&0
\end{pmatrix}
X(t),
\qquad
X(0)=
\begin{pmatrix}1\\0\end{pmatrix}.
$$

### Úloha 9 – Z rovnice druhého řádu na systém

Převeďte počáteční úlohu

$$
x(t+2)-4x(t+1)+3x(t)=0,
\qquad x(0)=0,\quad x(1)=1
$$

na systém prvního řádu a vyřešte jej.

### Úloha 10 – Ze systému na skalární rovnici

Uvažujte systém

$$
\begin{aligned}
x(t+1)&=2x(t)+y(t),\\
y(t+1)&=x(t)+2y(t),
\end{aligned}
\qquad
x(0)=1,\quad y(0)=0.
$$

Eliminujte $y(t)$, odvoďte rovnici druhého řádu pro $x(t)$ a systém vyřešte.

**Samostatně:** Vyřešte zbývající dvě úlohy na lineární systémy.

### Úloha 11 – Trojúhelníkový systém s různými vlastními čísly

Vyřešte

$$
X(t+1)=
\begin{pmatrix}
2&1\\
0&3
\end{pmatrix}
X(t),
\qquad
X(0)=
\begin{pmatrix}0\\1\end{pmatrix}.
$$

### Úloha 12 – Nehomogenní diagonální systém

Vyřešte

$$
X(t+1)=
\begin{pmatrix}
2&0\\
0&\frac12
\end{pmatrix}
X(t)
+
\begin{pmatrix}1\\1\end{pmatrix},
\qquad
X(0)=
\begin{pmatrix}0\\0\end{pmatrix}.
$$
