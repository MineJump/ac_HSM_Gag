# Academy Consult – Guerilla-Landingpage "Wohnung"

Landingpage für die Plakat-Kampagne im Univiertel: QR-Code auf dem Plakat
führt hierher, die Seite gibt sich 1,5–2 Sekunden als echtes Wohnungsinserat
aus und löst sich dann als Academy-Consult-Recruiting-Message auf.

## Tech-Stack

- Next.js 15 (App Router, TypeScript)
- Tailwind CSS v4
- framer-motion (Stufe-1 → Stufe-2 Animation)
- @vercel/analytics

Keine Datenbank, kein CMS, keine Formulare – rein statische Seite.

## Vor dem ersten Deploy: Platzhalter ausfüllen

Alle Stellen, die noch echte Werte brauchen, sind mit `TODO` markiert:

| Was | Datei |
|---|---|
| Bewerbungslink | `src/lib/constants.ts` → `BEWERBUNGS_LINK` |
| Website-Link ("Was wir machen") | `src/lib/constants.ts` → `WEBSITE_LINK` |
| Produktions-Domain (für OG-Tags) | `src/lib/constants.ts` → `SITE_URL` |

CI-Farben (`src/app/globals.css`) und Schrift (`src/app/layout.tsx`, Roboto)
sind bereits von der Live-Website academyconsult.de übernommen (Bordeaux
`#993333`, Orange-Akzent `#FA8C14`, dunkler Text `#28323C`) – bei Bedarf
gegen ein offizielles Brand-/Styleguide-PDF abgleichen, falls eines existiert.

## Lokale Entwicklung

```bash
npm install
npm run dev
```

Seite liegt unter `http://localhost:3000/wohnung` (Root `/` redirected dorthin).

Zum Testen der Animation mit deaktivierter Bewegung: In den Betriebssystem-
Einstellungen "Bewegung reduzieren" aktivieren (macOS: Bedienungshilfen →
Anzeige; iOS: Bedienungshilfen → Bewegung) – die Seite zeigt dann direkt
Stufe 2 ohne Animation.

## UTM-Tracking

CTA-Links reichen `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`,
`utm_content` aus der Aufruf-URL automatisch weiter. Plakat-QR-Code sollte
verlinken auf:

```
https://<domain>/wohnung?utm_source=plakat&utm_campaign=wohnung
```

## Klick-Tracking

Die beiden CTA-Buttons ("Jetzt bewerben", "Was wir machen") feuern beim Klick
ein Custom Event über `@vercel/analytics` (`cta_bewerben_click` /
`cta_website_click`, inkl. utm-Parametern als Properties). Sichtbar im
Vercel-Dashboard unter Project → Analytics → Events, sobald der Traffic auf
Produktion läuft (im `next dev`-Modus werden Events nur in der Konsole
geloggt, nicht ans Dashboard gesendet).

## Build prüfen

```bash
npm run build
npm run lint
```

## Deploy: GitHub → Vercel

1. Repo auf GitHub anlegen und pushen (siehe unten).
2. Auf [vercel.com](https://vercel.com) einloggen → "Add New… → Project" →
   das GitHub-Repo importieren. Vercel erkennt Next.js automatisch, keine
   Build-Einstellungen nötig.
3. Nach dem ersten Deploy unter Project → Settings → Domains die eigene
   Domain (z. B. `wohnung.academyconsult.de`) hinzufügen und den DNS-Eintrag
   beim Domain-Registrar setzen (CNAME auf `cname.vercel-dns.com` oder von
   Vercel vorgeschlagenen Wert).
4. `SITE_URL` in `src/lib/constants.ts` auf die finale Domain anpassen und
   erneut deployen, damit die OG-Tags korrekt sind.

### Kurzfassung zum Pushen

```bash
git remote add origin <deine-github-repo-url>
git push -u origin main
```

Anschließend in Vercel "Import Project" auswählen, das Repo verknüpfen –
jeder weitere Push auf `main` deployed automatisch neu.
