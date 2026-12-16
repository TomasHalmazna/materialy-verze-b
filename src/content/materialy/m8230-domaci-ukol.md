---
title: "Domácí miniprojekt: dynamika prodeje a cen vstupenek"
description: "Domácí miniprojekt na datech ze sekundárního trhu se vstupenkami (Taylor Swift, Wembley 2024): analytická řešení lineárních diferenčních modelů prodeje a ceny a jejich odhad z dat metodou nejmenších čtverců."
predmety: [m8230]
temata: [ekonomicke-modely, linearni-rovnice-prvniho-radu, linearni-systemy, odhad-parametru]
typ: [projekt, pdf, notebook, data]
cas: [diskretni]
uroven: pokrocila
poradi: 14
ke-stazeni:
  - soubor: M8230_DU_zadani.pdf
    popis: "Zadání miniprojektu (PDF)"
  - soubor: M8230_DU_TaylorSwift_zadani.ipynb
    popis: "Numerická část – Python (.ipynb)"
  - soubor: M8230_DU_TaylorSwift_zadani_R.ipynb
    popis: "Numerická část – R (.ipynb)"
  - soubor: M8230_DU_TaylorSwift_zadani_matlab.mlx
    popis: "Numerická část – MATLAB (.mlx)"
  - soubor: TaylorSwift_Wembley_GA_last42days_3day.csv
    popis: "Data – prodeje a ceny po třídenních blocích (CSV)"
notebook: M8230_DU_TaylorSwift_zadani.ipynb
autori: ["doc. RNDr. Lenka Přibylová, Ph.D."]
---

Domácí miniprojekt *Dynamika prodeje a cen vstupenek: Taylor Swift, Wembley 2024*. První část je
analytická, druhá numerická v připraveném notebooku (Python, R nebo MATLAB) s přiloženým CSV souborem.

## Zadání

**Kontext.** Studujeme část sekundárního trhu se vstupenkami typu Floor–General Admission na tři koncerty 21., 22. a 23. června 2024. Každému koncertu přísluší 14 nepřekrývajících se třídenních bloků s časovým indexem $k=0,\ldots,13$ (rostoucím směrem k datu koncertu). Označíme

$$
\begin{aligned}
q(k)&=\text{počet zachycených prodaných vstupenek v bloku }k,\\
p(k)&=\text{medián realizované ceny v bloku }k.
\end{aligned}
$$

Data pokrývají pouze transakce zachycené v dodaném souboru, nikoliv kompletní prodej vstupenek ani oficiální ceny pořadatele. Měna ani externí zdroj transakcí nejsou v dodaném CSV specifikovány; výsledky proto interpretujte pouze v kontextu této studijní datové sady.

### I. Analytická část

V této části jsou parametry *obecné reálné konstanty*; nic zatím neodhadujte z dat. U $Q_2$ předpokládejte dva různé charakteristické kořeny a $1-a_2-b_2\ne0$; u modelů ceny předpokládejte $a_0\ne1$ a $a_1\ne1$. Uvažujte $k\in\mathbb N_0$ a příslušné počáteční podmínky. **U všech modelů najděte obecné řešení a ukažte, jak se do něj dosazují počáteční podmínky.** V numerické části ověřte splnění uvedených předpokladů a u dvourozměrné soustavy porovnejte analytické řešení s rekurentní simulací.

### 1. Modely prodejní aktivity $Q_1$ a $Q_2$

**Model $Q_1$:**

$$
\boxed{\Delta q(k)=\alpha+\beta k,\qquad
q(k+1)=q(k)+\alpha+\beta k.}
$$

**Model $Q_2$:**

$$
\boxed{q(k+1)=a_2q(k)+b_2q(k-1)+c_2,\qquad k\geq1.}
$$

Obě rovnice vyřešte analyticky pro obecné parametry a příslušné počáteční podmínky. Rovnici $Q_2$ řešte metodami pro *skalární* lineární diferenční rovnice druhého řádu, nikoli převodem na soustavu.

### 2. Modely ceny $P_0$ a $P_1$

Cena se může s blížícím se koncertem měnit. Uvažujeme proto model závislý jen na současné ceně a model zahrnující také aktuální prodejní aktivitu:

$$
\boxed{P_0:\quad p(k+1)=a_0p(k)+b_0,}
\qquad
\boxed{P_1:\quad p(k+1)=a_1p(k)+\gamma q(k)+c_1.}
$$

Najděte obecná řešení. V modelu $P_1$ nejprve uvažujte $q(k)$ jako známou posloupnost a poté dosaďte řešení modelu $Q_1$.

### 3. Dvourozměrný model: spojení $Q_1$ a $P_1$

$$
\boxed{
\begin{aligned}
q(k+1)&=q(k)+\alpha+\beta k,\\
p(k+1)&=a_1p(k)+\gamma q(k)+c_1.
\end{aligned}}
$$

Pro $\boldsymbol{x}(k)=(q(k),p(k))^{\mathsf T}$ zapište soustavu ve tvaru $\boldsymbol{x}(k+1)=A\boldsymbol{x}(k)+\boldsymbol{b}(k)$ a najděte její obecné řešení.

**Návod pro tuto soustavu.** Předpokládejte $a_1\neq1$ a použijte matici sestavenou ze dvou vlastních vektorů:

$$
V=(v_1,v_2),
\qquad
\boldsymbol{x}(k)=V\boldsymbol{z}(k).
$$

Transformujte matici i nehomogenní člen: $\boldsymbol{z}(k+1)=V^{-1}AV\,\boldsymbol{z}(k)+V^{-1}\boldsymbol{b}(k)$. Po vyřešení skalárních rovnic proveďte zpětnou transformaci.

Odhadněte $a_1$ v numerické části a zkontrolujte splnění předpokladu $a_1\neq1$.

### II. Numerická část

Použijte připravený notebook a přiložený soubor CSV. Z **dat všech tří koncertů** odhadněte metodou nejmenších čtverců koeficienty modelů $Q_1$, $Q_2$, $P_0$ a $P_1$. Pro každý model vytvořte příslušnou matici známých hodnot a vektor pozorovaných výstupů, uveďte nalezené parametry, graficky porovnejte pozorované hodnoty s modelem a spočítejte RMSE reziduí.

**Neprovádíme dělení na trénovací a validační data.** Vypočtené RMSE tedy popisuje *chybu přizpůsobení na stejných datech*, ze kterých byly parametry odhadnuty, nikoli kvalitu predikce nového koncertu. Při porovnávání $Q_1$ a $Q_2$ použijte stejné časové indexy, pro které je dostupné $q(k-1)$. Posloupnosti nikdy nepropojujte přes hranice různých koncertů.

Pro soustavu $Q_1+P_1$ dále porovnejte jednokrokový výpočet, rekurentní simulaci a vyhodnocení analytického řešení, jak požaduje notebook.

## Notebook: numerická část

Z dat všech tří koncertů se odhadnou koeficienty modelů $Q_1,Q_2,P_0,P_1$ metodou nejmenších
čtverců, spočítají se chyby přizpůsobení (RMSE) a výsledek se stručně interpretuje. Na závěr se
porovná jednokrokový výpočet, volná simulace a analytické řešení soustavy. Části označené
**DOPLŇTE** jsou určené pro vlastní práci.
