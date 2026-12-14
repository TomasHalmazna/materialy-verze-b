---
title: Leslieho maticový model
description: "Věkově strukturovaná populace v diskrétním čase. Interaktivní simulace a Jupyter notebook ke stažení s výpočtem dominantního vlastního čísla a stabilní věkové struktury."
predmety: [m8230]
temata: [populacni-modely, linearni-systemy]
typ: [notebook, interaktivni]
cas: [diskretni]
uroven: zakladni
ke-stazeni:
  - soubor: leslieho-model.ipynb
    popis: Jupyter notebook (.ipynb)
notebook: leslieho-model.ipynb
autori: [doplnit]
aktualizovano: 2026-12-01
---

## Model

Populaci rozdělíme do čtyř věkových tříd a vývoj popíšeme rovnicí $\mathbf n_{t+1} = L\,\mathbf n_t$, kde

$$
L = \begin{pmatrix} 0 & f_2 & 1{,}1 & 0{,}4 \\ s_1 & 0 & 0 & 0 \\ 0 & 0{,}7 & 0 & 0 \\ 0 & 0 & 0{,}5 & 0 \end{pmatrix}.
$$

Dlouhodobé chování určuje **dominantní vlastní číslo** $\lambda_1$ matice $L$: pro $\lambda_1 > 1$ populace roste,
pro $\lambda_1 < 1$ vymírá. Podrobné odvození a úlohy najdete v notebooku níže.

## Simulace

Graf má logaritmickou osu $y$ – po odeznění počátečních výkyvů rostou (nebo klesají) všechny třídy
stejným tempem $\lambda_1$ a jejich křivky jsou rovnoběžné přímky.

<leslieho-model f2="1.2" s1="0.6"></leslieho-model>
