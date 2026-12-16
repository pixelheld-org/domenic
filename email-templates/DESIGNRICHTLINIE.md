# E-Mail-Designrichtlinie · Heilmasseur Domenic Hacker

Gilt für alle Marketing-Mails (saisonale Rundmails, Newsletter), die über Resend verschickt werden. Transaktionale Mails (Gutschein-Bestätigung aus `lib/email/`) folgen langfristig denselben Regeln.

Quelle der Wahrheit ist `email-templates/build.mjs`. Neue Mails entstehen dort, nicht im Resend-Editor. Sonst laufen Code und Konto auseinander.

## Grundidee

Die Mail ist ein Stück der Website, kein eigenes Design. Wer heilmasseur-domenic.at kennt, erkennt die Mail sofort: gleiche Farben, gleiche fette Überschriften, gleiches Logo, gleicher schwarzer Fußbereich. Dazu kommt das, was die Website nicht hat: Domenic spricht persönlich.

## Zwei Layouts, Domenic wählt pro Anlass

| | A · Brief | B · Website |
|---|---|---|
| Wirkung | persönliche Nachricht von Domenic | kleine Ausgabe der Website |
| Aufbau | Logo, Anrede, Text, ein Foto, Button, Unterschrift mit Porträt, P.S. | Kopfzeile, große zweifarbige Überschrift, Button, Foto randlos, Google-Bewertung, drei Fakten, schwarzer Fuß |
| Gut für | treue Stammkundschaft, ruhige Anlässe, Hauptpostfach statt „Werbung“ | Gutschein-Anlässe, Aufmerksamkeit, Mails, die verkaufen sollen |
| Länge | 120–180 Wörter | 40–60 Wörter Fließtext |

Pro Anlass gibt es beide Fassungen in Resend (Alias `saison-<anlass>-a` / `-b`). Ein drittes Layout (Gutschein-Karte mit Betragsauswahl) wurde in Runde 1 verworfen.

## Farben

Exakt die Werte der Website (`app/globals.css`):

| Rolle | Wert | Einsatz |
|---|---|---|
| Petrol | `#0d4f4f` | Links in der Kopfzeile, ruhige Akzente |
| Koralle | `#e8654a` | zweiter Teil der Überschrift (B), Button-Start |
| Gold | `#f2a93b` | Button-Ende, Bewertungssterne |
| Tinte | `#111111` | Überschriften, Namen |
| Fließtext | `#333333` | Absätze |
| Gedämpft | `#5c5c5c` | Untertitel, Zusatzinfos (mind. 4,5:1 auf Weiß) |
| Linie | `#e6ebea` | 1-px-Trenner |
| Fuß | `#0b0b0b` | Fußbereich Layout B, wie der Website-Footer |
| Seite | `#f6f6f4` | Hintergrund außen (B) |

Koralle nie für Fließtext oder kleine Schrift (zu wenig Kontrast). Pro Mail genau ein Koralle-Moment in der Überschrift und ein Button.

## Schrift

Die Website nutzt Geist, das lädt kaum ein Mailprogramm. Die Mail nimmt deshalb die Systemschrift (`-apple-system, Helvetica Neue, Helvetica, Arial`) und holt die Website-Wirkung über Gewicht und Laufweite:

- Überschrift B: 42/46 px, Gewicht 800, Laufweite −1 px, am Handy 32/36 px
- Zitat: 21/30 px, Gewicht 600
- Fließtext: 17 px, Zeilenhöhe 27–28 px
- Klein und Fuß: 12–15 px

## Überschrift (Layout B)

Zweiteilig, wie auf der Website („Faire Preise. **Spürbare Wirkung**“): erster Teil schwarz, zweiter Teil koralle. Der koralle Teil ist kurz, 1–3 Wörter, und trägt die Pointe. Maximal zwei Zeilen am Desktop.

**Keine** kleinen Großbuchstaben-Labels über der Überschrift („FRÜHLING“, „ANGEBOT“). Die Überschrift spricht für sich.

## Button

- Eine Pille mit Verlauf Koralle → Gold, weißer fetter Text, weicher Schatten, wie „Termin buchen“ auf der Website
- Genau **ein** Button pro Mail, Text nennt die Handlung: „Termin buchen“, „Gutschein verschenken“
- Fallback für Outlook: volle Koralle (`bgcolor`)

## Bilder

- Praxis, Behandlung und Domenic nur auf echten Fotos (`public/images/email/`), keine Stockfotos
- Gutschein-Motive (z. B. `weihnachtsgutschein.jpg`): Karte im Stil des echten Gutscheins aus HTML gerendert (Text und Logo exakt), nur die Deko im Hintergrund (Tannenzweige, Holztisch) ist KI-generiert. Nie Personen oder die Praxis generieren
- JPG, 1200 px breit, unter 250 KB, keine WebP- oder SVG-Dateien (viele Mailprogramme zeigen sie nicht)
- A: Foto mit 14 px Rundung im Textfluss · B: Foto randlos über die volle Breite
- Jedes Bild hat einen beschreibenden Alt-Text, denn viele Leser sehen die Mail zuerst ohne Bilder
- Die Dateien werden live von heilmasseur-domenic.at geladen: **nie umbenennen oder löschen**, sonst fehlen sie in allen alten Mails

## Inhalt und Ton

- **Sie-Form**, Absender ist Domenic in der Ich-Form
- Anrede „Liebe Kundin, lieber Kunde,“ (keine Namensvariable, damit nichts leer bleibt)
- Nur Fakten, die auf der Website stehen: drei Jahre gültig, sofort als PDF, 30–500 €, Block-Karten, Zuschuss je nach Krankenkasse
- **Keine Preise** in Saison-Mails (ändern sich, stehen auf /preise)
- Keine Heilversprechen: „kann entlasten“, nicht „hilft gegen“
- Kundenstimmen nur wörtlich aus echten Google-Bewertungen, mit Vorname bzw. Kürzel wie auf der Website. Bewertungszahl (derzeit 5,0 aus 74) vor jeder Aussendung prüfen
- Keine Zitate, die Domenic in den Mund gelegt werden, ohne dass er sie freigibt
- Pausierte Angebote (derzeit Hausbesuche) nicht erwähnen
- Österreichisch: Jänner, Christbaum

## Pflichtbestandteile

- Vorschautext (Preheader), 50–90 Zeichen, ergänzt den Betreff und wiederholt ihn nicht
- Fußbereich mit Name, Adresse, Telefon, Website
- Abmeldelink `{{{RESEND_UNSUBSCRIBE_URL}}}` (Pflicht für Werbung nach § 174 TKG)
- Absender `praxis@heilmasseur-domenic.at`, Antworten gehen an dieselbe Adresse

## Abstände

Seitenrand 32 px (A) bzw. 40 px (B), am Handy 24 px. Über einem neuen Abschnitt mehr Luft als darunter. Trenner nur als 1-px-Linie, keine Kästen, keine farbigen Infoboxen, keine Karten in Karten.

## Neue Mail anlegen

1. In `email-templates/build.mjs` einen Eintrag in `SEASONS` ergänzen (Betreff, Vorschautext, Überschrift in zwei Teilen, Lead, Brieftext, Foto, Bewertung, Grußformel, optional P.S.)
2. `node email-templates/build.mjs` erzeugt die Fassungen A und B in `email-templates/dist/`, im Browser prüfen
3. `email-templates/upload.sh` lädt alles als Entwurf in Domenics Resend-Konto (CLI-Profil `domenic`)
4. Vor dem Versand: Testmail an sich selbst, auf iPhone und in Gmail ansehen
