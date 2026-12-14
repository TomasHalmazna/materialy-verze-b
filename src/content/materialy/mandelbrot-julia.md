---
title: Mandelbrotova a Juliovy množiny
description: "Interaktivní průzkumník: zvolte parametr c v Mandelbrotově množině a sledujte, jak se mění tvar příslušné Juliovy množiny."
predmety: [m9bcf]
temata: [fraktaly, komplexni-dynamika]
typ: [interaktivni, vyklad]
cas: [diskretni]
uroven: pokrocila
autori: [doplnit]
aktualizovano: 2026-12-01
---

## Definice

Pro komplexní parametr $c$ uvažujme zobrazení $f_c(z) = z^2 + c$.

- **Vyplněná Juliova množina** $K_c$ je množina počátečních bodů $z_0$, jejichž trajektorie zůstává omezená;
  **Juliova množina** $J_c = \partial K_c$ je její hranice.
- **Mandelbrotova množina** $M$ je množina parametrů $c$, pro které trajektorie kritického bodu $z_0 = 0$ zůstává omezená.

Platí **dichotomie**: je-li $c \in M$, je $J_c$ souvislá; je-li $c \notin M$, je $J_c$ totálně nesouvislá (Cantorův prach).
V obou případech se používá kritérium úniku: jakmile $|z_n| > 2$, trajektorie utíká do nekonečna.

## Průzkumník

Klikněte nebo táhněte v levém obrázku – zvolený parametr $c$ je vyznačen růžovým bodem a vpravo se okamžitě
překreslí příslušná Juliova množina. Barva udává, jak rychle bod „unikl“; černé body neunikly vůbec.

<mandelbrot-julia re="-0.123" im="0.745"></mandelbrot-julia>

## Tipy

- $c = 0$: $J_c$ je jednotková kružnice.
- $c = -1$: „bazilika“ – kritický bod leží na cyklu periody 2.
- $c \approx -0{,}123 + 0{,}745\,i$: Douadyho králík.
- $c = i$: dendrit – $K_c$ nemá vnitřek.
- $c = 0{,}3$: parametr těsně vně $M$ – Cantorův prach.
