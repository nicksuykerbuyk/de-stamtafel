import { getCollection, type CollectionEntry } from 'astro:content';

export type Event = CollectionEntry<'events'>;

/** JJJJ-MM-DD, ook gebruikt in data-tot en data-vanaf */
export const isoDatum = (d: Date) => d.toISOString().slice(0, 10);
export const toonDatum = (d: Date) => d.toLocaleDateString('nl-BE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const vandaag = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Brussels' });
/** De dag zelf telt nog als komend */
export const isVoorbij = (d: Date) => vandaag() > isoDatum(d);

/** Alle events, vroegste eerst */
export const alleEvents = async () => (await getCollection('events')).sort((a, b) => +a.data.datum - +b.data.datum);
