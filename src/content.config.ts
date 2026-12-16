import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CASY, TYPY, UROVNE } from './lib/taxonomie';

const klice = <T extends Record<string, unknown>>(o: T) => Object.keys(o) as [keyof T & string, ...(keyof T & string)[]];

const temata = defineCollection({
  loader: file('src/data/temata.yaml'),
  schema: z.object({
    nazev: z.string(),
    popis: z.string(),
  }),
});

const predmety = defineCollection({
  loader: file('src/data/predmety.yaml'),
  schema: z.object({
    kod: z.string().optional(),
    stitek: z.string(),
    nazev: z.string(),
    kratce: z.string(),
    stav: z.enum(['vyuka', 'pripravuje-se']),
    fakulta: z.string().optional(),
    semestr: z.string().optional(),
    vyucujici: z.string().optional(),
    is: z.url().optional(),
    anotace: z.array(z.string()).default([]),
    osnova: z
      .array(
        z.object({
          tydny: z.string(),
          obsah: z.string(),
          temata: z.array(reference('temata')).default([]),
        }),
      )
      .default([]),
  }),
});

const materialy = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/materialy' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(320, 'Popis do katalogu má mít nejvýše 320 znaků.'),
    image: z.string().default('nahled.png'),
    predmety: z.array(reference('predmety')).min(1),
    temata: z.array(reference('temata')).min(1),
    typ: z.array(z.enum(klice(TYPY))).min(1),
    cas: z.array(z.enum(klice(CASY))).min(1),
    uroven: z.enum(klice(UROVNE)),
    'ke-stazeni': z
      .array(z.object({ soubor: z.string(), popis: z.string() }))
      .default([]),
    // Notebook(y) z public/materialy/<id>/, jejichž náhled (bez spouštění) se zobrazí na stránce
    notebook: z
      .union([z.string(), z.array(z.string())])
      .optional()
      .transform((v) => (v === undefined ? [] : Array.isArray(v) ? v : [v])),
    // Řešení se nezveřejňuje s materiálem; bez `odkaz` se zobrazí „Řešení bude zveřejněno“
    reseni: z
      .object({
        popis: z.string().optional(),
        odkaz: z.url().optional(),
      })
      .optional(),
    // Pořadí v seznamu materiálů na stránce předmětu (menší dříve)
    poradi: z.number().optional(),
    autori: z.array(z.string()).default([]),
    aktualizovano: z.coerce.date().optional(),
  }),
});

export const collections = { temata, predmety, materialy };
