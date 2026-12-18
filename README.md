> **Repozitář byl přesunut na GitLab Masarykovy univerzity:** <https://gitlab.ics.muni.cz/ndteam/nudy>
> Web se studijními materiály je nově na <https://ndteam.gitlab-pages.ics.muni.cz/nudy/>.
> Tento repozitář je archivovaný a dál se neaktualizuje.

# Návrh B – katalog studijních materiálů v Astro

Statický web postavený na frameworku [Astro](https://astro.build) ve stylu
[MIT OpenCourseWare](https://ocw.mit.edu): katalog s filtry (předmět × téma × typ ×
čas × úroveň) a počty výsledků, stránky předmětů s osnovou, rozcestník témat napříč
předměty a stránky jednotlivých materiálů.

Materiály se píší v Markdownu se vzorci v LaTeXu. Předměty a témata jsou v
číselnících (`src/data/*.yaml`). **Překlep v ID tématu nebo předmětu zastaví
sestavení webu** a chybová hláška vypíše povolené hodnoty. Interaktivní ukázky jsou
samostatné prvky (`<pavucinovy-diagram>` apod.), které jdou vložit do libovolného
materiálu. Grafy kreslí knihovna Observable Plot.

## Struktura

```
astro.config.mjs                 konfigurace (adresa webu, vzorce KaTeX)
src/data/predmety.yaml           registr předmětů (anotace, osnova po týdnech)
src/data/temata.yaml             registr témat sdílených všemi předměty
src/content/materialy/<id>.md    jeden materiál = jeden soubor
public/materialy/<id>/           soubory k materiálu (náhled, PDF, notebook…)
src/content.config.ts            schéma – jaká pole materiál musí mít
src/lib/taxonomie.ts             pevné číselníky: typ, čas, úroveň
src/widgets/*.ts                 interaktivní ukázky (Web Components + Observable Plot)
src/pages/                       stránky webu (úvod, katalog, předměty, témata…)
src/components/                  karty, náhled notebooku
src/styles/global.css            vzhled
```

## Jak přidat materiál

1. Vytvořte `src/content/materialy/<id>.md` (zkopírujte existující). `<id>` je
   název bez diakritiky a mezer a zároveň část adresy: `/materialy/<id>/`.
2. Soubory k materiálu dejte do `public/materialy/<id>/` – vždy `nahled.png`
   (cca 600 × 340 px, obrázek do katalogu), dále PDF, notebooky apod.
   Soubory složek `m8230-*` ukládá git bajtově beze změny (bez převodu konců
   řádků, viz `.gitattributes`); pro další předmět tam přidejte obdobný řádek.
3. Vyplňte hlavičku:

   ```yaml
   ---
   title: "Název materiálu"
   description: "Jedna až dvě věty do katalogu (max. 320 znaků)."
   predmety: [m8230, m9bcf]          # id ze src/data/predmety.yaml
   temata: [bifurkace, chaos]        # id ze src/data/temata.yaml
   typ: [vyklad, interaktivni]       # interaktivni | vyklad | priklady | notebook | pdf | projekt | data
   cas: [diskretni]                  # diskretni | spojity
   uroven: zakladni                  # zakladni | pokrocila
   poradi: 3                         # volitelné – pořadí na stránce předmětu (např. číslo cvičení)
   ke-stazeni:                       # volitelné – tlačítka ke stažení
     - soubor: muj-notebook.ipynb    #   soubor z public/materialy/<id>/
       popis: Jupyter notebook (.ipynb)
   notebook: muj-notebook.ipynb      # volitelné – náhled notebooku; více náhledů: [a.ipynb, b.ipynb]
   reseni: {}                        # volitelné – panel „Řešení“ (viz níže)
   autori: [Jméno Příjmení]
   aktualizovano: 2026-12-01
   ---
   ```

   Panel **Řešení**: `reseni: {}` zobrazí „Řešení bude zveřejněno.“; s odkazem
   `reseni: {odkaz: "https://…", popis: "…"}` vede tlačítko na řešení uložené
   mimo veřejný web (např. v soukromém repozitáři). Soubory s řešením do
   `public/` nikdy nedávejte – vše, co je tam, je veřejné.

4. Hotovo – katalog, stránky předmětů i témat se aktualizují samy.

**Témata** (`src/data/temata.yaml`): `diferencni-rovnice` · `linearni-systemy` ·
`populacni-modely` · `pevne-body-a-stabilita` · `periodicke-orbity` · `bifurkace` ·
`chaos` · `fraktaly` · `komplexni-dynamika` · `diferencni-pocet` · `sumacni-pocet` ·
`linearni-rovnice-prvniho-radu` · `linearni-rovnice-vyssiho-radu` · `nelinearni-systemy` ·
`vekove-strukturovane-modely` · `epidemiologicke-modely` · `ekonomicke-modely` ·
`populacni-genetika` · `odhad-parametru` · `diskretizace` · `interakce-populaci`

### Jak přidat téma nebo předmět

- **Téma:** do `src/data/temata.yaml` přidejte položku s `id`, `nazev` a `popis`.
  Pak ho můžete použít v materiálech i v osnově předmětů.
- **Předmět:** do `src/data/predmety.yaml` přidejte položku (vzorem je `m8230`).
  `stav: pripravuje-se` označí předmět jako připravovaný (např. budoucí
  „Spojité deterministické modely“ – je tam už připravený). Témata v osnově
  (`osnova[].temata`) propojují předmět s rozcestníkem témat.

### Typy obsahu

| Chci… | Jak |
|---|---|
| vzorce | LaTeX mezi `$…$` nebo `$$…$$` (u `$$` dejte značky na samostatné řádky) |
| skrývané řešení | `<details class="reseni"><summary>Řešení</summary> … </details>` (prázdný řádek za `<summary>` i před `</details>`) – viz `stabilita-priklady.md` |
| PDF ke stažení | soubor do `public/materialy/<id>/` a uvést v `ke-stazeni` |
| notebook ke stažení + náhled na webu | notebook uložit **se spuštěnými výstupy**, uvést v `ke-stazeni` i v `notebook:` – viz `m8230-cviceni-02.md` |
| interaktivní graf | vložit značku ukázky (viz níže) |

Notebook se na webu nespouští. Při sestavení se z něj vytvoří statický náhled
(text, vzorce, kód a obrázkové výstupy).

### Interaktivní ukázky

Ukázku vložíte do textu materiálu jako HTML značku. Atributy určují počáteční
hodnoty, které si čtenář pak mění posuvníky:

| Značka | Co ukazuje |
|---|---|
| `<pavucinovy-diagram r="2.8" x0="0.1" n="40"></pavucinovy-diagram>` | pavučinový diagram a časová řada logistického zobrazení |
| `<bifurkacni-diagram rmin="2.8" rmax="4"></bifurkacni-diagram>` | bifurkační diagram logistického zobrazení, přiblížení tažením, body zdvojení periody |
| `<mandelbrot-julia re="-0.123" im="0.745"></mandelbrot-julia>` | Mandelbrotova množina; kliknutím nebo tažením se volí *c* pro Juliovu množinu |
| `<leslieho-model f2="1.2" s1="0.6"></leslieho-model>` | simulace Leslieho maticového modelu |
| `<euler-logisticka h="0.5"></euler-logisticka>` | Eulerova metoda vs. přesné řešení – přechod spojitý → diskrétní čas |

Novou ukázku přidáte jako soubor `src/widgets/<nazev>.ts` (vzorem je nejkratší
`euler-logisticka.ts`) a jeho registrací v `src/widgets/index.ts`. Kód ukázky se
stahuje jen na stránkách, kde je použita.

## Lokální náhled

Potřebujete [Node.js](https://nodejs.org) ve verzi LTS (alespoň 22.23). Bez
administrátorských práv lze použít variantu `.zip` – stačí ji rozbalit a přidat do `PATH`.

```bash
npm install          # poprvé – stáhne závislosti do node_modules/
npm run dev          # živý náhled na http://localhost:4321
npm run check        # kontrola typů a schématu (bez sestavení)
npm run build        # sestaví web do složky dist/
npm run preview      # náhled sestaveného webu
```

Když se po změně závislostí nebo nastavení vzorců web chová divně (např. staré
vykreslení vzorců), smažte mezipaměť `.astro/` a `node_modules/.astro/` a sestavte znovu.

> Projekt nedoporučuji sestavovat přímo ve složce synchronizované přes OneDrive
> (`node_modules/` má desítky tisíc souborů). Lepší je klon repozitáře mimo OneDrive.

## Zveřejnění

- **GitHub Pages:** `.github/workflows/deploy.yml` po každém pushi do `main`
  zkontroluje, sestaví a zveřejní web. U pull requestů jen kontroluje. V repozitáři
  nastavte *Settings → Pages → Source: GitHub Actions*.
- **GitLab Pages:** `.gitlab-ci.yml` (pro GitLab, který má Pages povolené).
- **Jakýkoli webový server:** stačí nahrát obsah složky `dist/` – jsou to jen statické soubory.

Pokud web běží v podsložce (např. `https://org.github.io/repozitar/`), musí to vědět
už při sestavení. Workflow pro GitHub i GitLab to nastaví samy. Při ručním sestavení
nastavte proměnné prostředí:

```powershell
$env:SITE_URL = "https://org.github.io"; $env:BASE_PATH = "/repozitar/"; npm run build
```
