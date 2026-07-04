# Design-Entscheidungen

Farbpalette weiterhin aus dem Arvotext Corporate Design (`arvotext-corporate-design`-Skill). Typografie & Layout wurden nach realen Marketing-Referenzbildern (Screenshots vom 2026-07-04) angepasst — dort dominiert ein fetter, serifenloser Look statt der Skill-Serife (die eher für Print/Dokumente gedacht ist).

## Farbschema
| Rolle | Hex | Verwendung |
|---|---|---|
| Magenta (Primärakzent) | `#FF01FB` | Jetzt dominante Akzentfarbe: Hero-Hintergrund, Headings, Haupt-CTA |
| Cyan (Sekundärakzent) | `#02A9EA` | Sekundärakzente (z. B. Feature-Icons) |
| Gelb (Tertiärakzent) | `#FAFF00` | Highlights/Badges, dezente Fläche |
| Off-White (Hintergrund) | `#FFFEFF` | Seiten-/Sektionshintergrund |
| Near-Black (Text) | `#000300` | Fließtext auf hellem Hintergrund |
| Weiß | `#FFFFFF` | Text/Buttons auf Magenta-Flächen |

## Typografie
- **Headings:** fetter, geometrischer Sans-Serif (Poppins, Bold/Extrabold) — orientiert an den Referenzbildern („SPRACHE TRIFFT KI-EXPERTISE", „KI UND MEHRSPRACHIGE KOMMUNIKATION").
- **Body-Text:** neutraler, gut lesbarer Sans-Serif (Inter), Normalgewicht.
- Headings auf hellem Hintergrund: Magenta (`#FF01FB`). Headings auf Magenta-Hintergrund: Weiß.
- Hero-Headline: sehr groß, extrabold, weiß auf Magenta.

## Layout
Struktur-Vorlage: Screenshots der „Mimmit koodaa"-Website (2026-07-04) — Farben/Fonts/Inhalte bleiben unsere eigenen, nur das Layout-Muster wurde übernommen:

1. **Nav-Leiste** — dunkler Streifen (Near-Black), Logo links in weißer Kreis-Badge, Anker-Links rechts (uppercase, bold)
2. **Hero** — vollflächiger Magenta-Hintergrund (kein Card-Rahmen mehr), Headline/Subline/CTA links, Bild-Collage (Grid aus Platzhaltern) rechts
3. **Modell-Sektion** — dunkler Hintergrund (Near-Black, weißer Text), Bild links + HI+AI+QA-Erklärtext rechts; darin eingebettet eine abgerundete **Gelb-Karte** mit 4 Spalten (= unsere 4 Leistungen)
4. **Warum/Für wen/Wie** — drei nebeneinanderliegende, abgerundete **Magenta-Karten** auf hellem Hintergrund, je eine kurze Antwort
5. **Angebot** — Webinar-Detailtext, Lernpunkte, Zielgruppe (wie bisher, Magenta-Headings)
6. **Abschluss-CTA** — Magenta-Pill-Button
7. **Footer**

- Max. Content-Breite: `max-w-6xl`, zentriert
- Großzügiger vertikaler Abstand zwischen Sektionen (`py-16`–`py-24`)
- Card-Sprache durchgängig `rounded-3xl`

## Bilder & Grafiken
- Arvotext-Logo (`public/arvotext-logo.jpg`) im Header, oben links
- Hero & Problem/Nutzen bekommen Illustrationen (Roboter-Motiv laut Referenz) — **Bilddateien folgen vom Nutzer**, bis dahin Platzhalter-Flächen
- Platzhalter: gestricheltes Rahmen-Feld mit Hinweistext, gleiche Seitenverhältnisse wie später das echte Bild

## Buttons & Interaktionen
- Hero-CTA: weißer Pill-Button, Magenta-Text (Kontrast zur Magenta-Fläche)
- Content-CTA (auf hellem Hintergrund): Magenta-Pill-Button, weißer Text
- Hover: leichte Aufhellung/Verdunkelung + Schatten
- Abgerundete Ecken durchgängig (Karten `rounded-3xl`, Buttons `rounded-full`)

## Responsive Breakpoints
- Mobile-first (Tailwind-Standard): `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px
- Zweispaltige Layouts (Hero, Problem/Nutzen) brechen bei `md` auf Mehrspaltigkeit um, davor gestapelt mit Bild zuerst oder danach je nach Sektion
