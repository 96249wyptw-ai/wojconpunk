# wojconpunk

Website von WOJcon – Lean- & Prozessberatung, Jörg Wojtun (Bonn / Rheinland).
**Bleistift. Papier. Taten.**

Statische Seite ohne Build-Schritt: `index.html` im Browser öffnen oder den Ordner auf einen beliebigen Webserver legen.

## Aufbau

- `index.html` – Startseite (One-Pager)
- `assets/wojcon.css` – Styles der Startseite
- `assets/fonts/` – Anton und Anonymous Pro, lokal eingebunden (SIL Open Font License, Lizenztexte liegen daneben)
- `assets/fonts.css` – Raleway (CI-Schrift, eingebettet)
- `.htaccess` – erzwingt HTTPS und www: alles wird per 301 auf https://www.wojcon.de weitergeleitet
- `assets/musiktipps.js` – Musiktipp-Rotation (ca. 5 Songs, zufällig je Seitenaufruf): nur diese Datei ändern und hochladen
- `assets/brand/` – Figürchen-Ablauf und Logo-Konstruktion (Vektor, aus der CI)
- `downloads/` – kostenlose TIMWOOD-Academy-Vorlagen
- `production-rebels/`, `timwood/` – Seiten der Netzwerkprojekte
- `docs/` – E-Mail-Signatur
- `llms.txt`, `robots.txt`, `sitemap.xml` – Suchmaschinen & KI-Crawler

Keine Cookies, kein Tracking, keine externen Schriften oder Karten.
