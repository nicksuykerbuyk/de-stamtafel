/** Alle formulieren op één plek: gebruikt door Formulier.astro én door de controle in /api/contact. */
type Basis = { naam: string; label: string; verplicht?: boolean; placeholder?: string; autocomplete?: string };
export type Veld =
  | (Basis & { type: 'text' | 'email' | 'textarea' })
  | (Basis & { type: 'keuze'; opties: string[] });

type Definitie = { onderwerp: string; velden: Veld[]; knop: string; gelukt: string; akkoord: boolean };

const naam: Veld = { naam: 'name', label: 'Naam', type: 'text', verplicht: true, placeholder: 'Voornaam + naam', autocomplete: 'name' };
const email: Veld = { naam: 'email', label: 'E-mailadres', type: 'email', verplicht: true, placeholder: 'Je e-mailadres', autocomplete: 'email' };
const btw: Veld = { naam: 'btw', label: 'BTW-nummer', type: 'text', placeholder: 'BTW-nummer' };

export const formulieren = {
  contact: {
    onderwerp: 'Contactformulier website',
    velden: [{ ...naam, placeholder: 'Je naam' }, email, { naam: 'bericht', label: 'Bericht', type: 'textarea', verplicht: true, placeholder: 'Je bericht' }],
    knop: 'Verzenden',
    gelukt: 'Bericht verzonden! We nemen snel contact met je op. Bekijk ook zeker je spamfolder.',
    akkoord: true,
  },
  lid: {
    onderwerp: 'Inschrijving De Stamtafel',
    velden: [naam, email, { naam: 'bedrijf', label: 'Bedrijfsnaam', type: 'text', placeholder: 'Bedrijfsnaam', autocomplete: 'organization' }, btw],
    knop: 'Ik wil lid worden!',
    gelukt: 'Bedankt voor je inschrijving! Je ontvangt binnenkort meer informatie van ons.',
    akkoord: false,
  },
  event: {
    onderwerp: 'Event registratie',
    velden: [
      naam,
      email,
      btw,
      { naam: 'inschrijving', label: 'Hoe wil je je inschrijven?', type: 'keuze', verplicht: true, opties: ['Ik ben al lid', 'Ik wil graag lid worden', 'Ik wil éénmalig deelnemen'] },
    ],
    knop: 'Aanmelden',
    gelukt: 'Dankjewel voor je aanmelding! Je krijgt van ons nog een bevestiging met meer informatie.',
    akkoord: false,
  },
  nieuwsbrief: {
    onderwerp: 'Aanmelding nieuwsbrief website',
    velden: [email],
    knop: 'Aanmelden',
    gelukt: 'Bedankt voor je aanmelding! Je krijgt weldra een mailtje.',
    akkoord: false,
  },
} satisfies Record<string, Definitie>;

export type FormulierType = keyof typeof formulieren;
