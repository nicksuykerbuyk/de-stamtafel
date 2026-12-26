/**
 * Inhoud die via Pages CMS aangepast wordt (zie .pages.yml in de root).
 * De schema's zijn streng: klopt er iets niet, dan mislukt de build en blijft de vorige versie online.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tekst = z.string().trim().min(1);
/** Pages CMS bewaart een leeg veld soms als "" of null */
const optioneel = z.string().trim().nullish().transform((v) => v || undefined);

/** Komend of afgelopen volgt vanzelf uit de datum (zie src/lib/events.ts). */
const events = defineCollection({
  loader: glob({ base: './src/content/events', pattern: '**/[^_]*.md' }),
  schema: ({ image }) =>
    z.object({
      title: tekst,
      datum: z.coerce.date(),
      locatie: tekst,
      adres: tekst,
      prijsLeden: tekst,
      prijsNietLeden: optioneel,
      /** Korte tekst op de kaart; **vet** mag */
      kort: tekst,
      foto: image(),
      fotoAlt: tekst,
      /** Aanmeldformulier tonen (verdwijnt vanzelf na de datum) */
      aanmelden: z.boolean().default(true),
      openbaar: z.boolean().default(false),
      galerij: z.array(image()).nullish(),
      seoTitel: optioneel,
      seoOmschrijving: optioneel,
    }),
});

const data = (pattern: string) => glob({ base: './src/data', pattern });

const melding = defineCollection({
  loader: data('melding.yml'),
  schema: z.object({ tekst: optioneel, knop: optioneel, link: optioneel, tot: z.coerce.date().nullish() }),
});
const lidgeld = defineCollection({
  loader: data('lidgeld.yml'),
  schema: z.object({ titel: tekst, tekst, prijsEvent: tekst, prijsLid: tekst, prijsLidOud: optioneel }),
});
const reviews = defineCollection({ loader: data('reviews.yml'), schema: z.object({ reviews: z.array(tekst).min(1) }) });
const faq = defineCollection({
  loader: data('faq.yml'),
  schema: z.object({ vragen: z.array(z.object({ vraag: tekst, antwoord: tekst })).min(1) }),
});

export const collections = { events, melding, lidgeld, reviews, faq };
