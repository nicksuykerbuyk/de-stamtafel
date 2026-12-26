/**
 * Alle klantgegevens op één plek.
 * Per klant: dit bestand invullen + src/styles/tokens.css aanpassen.
 */
export const site = {
  /** Volledige URL zonder slash op het einde (nodig voor sitemap en canonical links) */
  url: 'https://de-stamtafel.be',
  /** workers.dev-adres van de Worker; de automatische klikronde test hier zolang de site niet live is */
  previewUrl: 'https://de-stamtafel.nick-c6f.workers.dev',
  /** false = proefversie: alle pagina's op noindex. Bij de livegang op true zetten. */
  live: false as boolean,
  name: 'De Stamtafel',
  /** Standaard SEO-omschrijving, per pagina te overschrijven */
  description: 'Bij De Stamtafel pakken we netwerken anders aan! Geen stijve bedoeling of verplichte aanwezigheden. Wel gezellig en laagdrempelig.',
  locale: 'nl-BE',
  /** Standaard deelafbeelding (1200×630) in /public */
  ogImage: '/og-image.png',

  contact: {
    email: 'sofie@billiebranding.be',
    phone: '+32 477 91 53 13',
    /** Laat leeg wat niet van toepassing is */
    address: {
      street: 'Kapelstraat 99',
      postalCode: '2910',
      city: 'Essen',
      country: 'BE',
    },
    vat: 'BE0804.561.154',
  },

  /** Hoofdmenu. Volgorde = volgorde in de header. */
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Over ons', href: '/over/' },
    { label: 'Events', href: '/events/' },
    { label: 'Informatie', href: '/lid-worden/' },
    { label: 'Contact', href: '/contact/' },
  ],

  /** Knop rechts in de header (optioneel, zet op null om te verbergen) */
  headerCta: { label: 'Lid worden', href: '/lid-worden/#lid-worden' } as { label: string; href: string } | null,

  socials: {
    facebook: '',
    instagram: '',
    linkedin: '',
  },

  /** Contactformulier */
  form: {
    /** Waar de aanvragen naartoe gaan */
    to: 'info@billiebranding.be',
    /**
     * Hoe de mail verstuurd wordt:
     * - 'smtp':  via de eigen mailbox van de klant (bv. MXroute). Wachtwoord = Secret SMTP_PASSWORD.
     * - 'brevo': via Brevo. API-sleutel = Secret BREVO_API_KEY.
     * - 'formspark': via Formspark. Geen wachtwoord of DNS nodig, alleen het formulier-ID hieronder.
     *   De ontvangers stel je in Formspark zelf in ('to' en 'from' worden dan niet gebruikt).
     */
    provider: 'formspark' as 'smtp' | 'brevo' | 'formspark',
    /**
     * Formulier-ID's uit Formspark (niet geheim). Zolang een ID leeg is, kan dat formulier niet verzenden.
     * - algemeen: contact, lid worden en nieuwsbrief
     * - events:   aanmelden voor een event; in Formspark met automatisch antwoord (Autoresponder)
     */
    formspark: { algemeen: '08PqYf5CN', events: '7u5PbjFf5' },
    /**
     * Afzender. Bij smtp: het adres van de mailbox zelf (anders faalt SPF/DKIM).
     * Bij brevo: een geverifieerde afzender in Brevo.
     */
    from: { email: 'info@de-stamtafel.be', name: 'Website De Stamtafel' },
    smtp: {
      /** Bij MXroute: de servernaam uit het MXroute-panel (bv. xxx.mxrouting.net) */
      host: 'mail.billiebranding.be',
      /** 465 = TLS (aanbevolen), 587 = STARTTLS */
      port: 465,
      username: 'info@de-stamtafel.be',
      /** Naam van de mailprovider voor de privacyverklaring (bv. 'MXroute') */
      providerName: 'MXroute',
    },
    /**
     * Turnstile site key (publiek). Dit is de testsleutel van Cloudflare,
     * die altijd slaagt: vervangen door de echte sleutel per site.
     */
    turnstileSiteKey: '0x4AAAAAAHB8c0914w0wrlQ8',
  },

  /**
   * Bezoekersstatistieken gebeuren standaard via Cloudflare Web Analytics (zonder cookies,
   * automatisch ingevoegd door Cloudflare, aan te zetten per zone in het dashboard).
   * Google Analytics 4 en de Meta-pixel alleen als de klant het echt nodig heeft.
   * Allebei leeg = geen trackers en geen cookiebanner (standaard).
   * Eén ingevuld = cookiebanner verschijnt, het script laadt pas na toestemming.
   */
  analytics: {
    ga4Id: '',
    /** Meta-pixel-id. Ook de CSP in public/_headers aanvullen (zie CookieBanner.astro). */
    metaPixelId: '',
  },

  /**
   * Privacyverklaring: wordt automatisch opgebouwd uit de instellingen hierboven.
   * Hier alleen aanvullen wat niet af te leiden is.
   */
  privacy: {
    /** Datum van de laatste wijziging (JJJJ-MM-DD) */
    updated: '2026-12-26',
    /** Hoe lang berichten via het formulier bewaard worden. Afstemmen met de klant. */
    retention: 'zolang nodig is om je vraag te behandelen en eventuele opvolging te verzorgen',
    /** Ingesloten inhoud via <Embed> (laadt pas na een klik): 'youtube' en/of 'maps' */
    embeds: [] as ('youtube' | 'maps')[],
    /** Extra diensten die persoonsgegevens verwerken (bv. een boekingstool of een andere <Embed type="iframe">) */
    extraProcessors: [] as { name: string; purpose: string; url: string }[],
  },
};

export type Site = typeof site;
