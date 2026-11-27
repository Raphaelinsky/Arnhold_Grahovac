# Wirtschaftskanzlei Arnhold Grahovac — Statische Webseite (GitHub Pages)

Moderne, schlanke und 100 % kostenlose statische HTML/CSS/JS-Webseite für **www.arnhold-grahovac.de** – ohne Wix, ohne externe Tracker, ohne Cookie-Banner-Zwang (alle Schriftarten, Bilder und PDFs liegen lokal im Repository).

## Projektstruktur

- `index.html` – Hauptseite (Hero, Über uns & Team, Kundenstimmen, Partner, Kundenapp, Services, nativer Krankenkassenrechner 2026 für 90 Kassen + Top-3-Empfehlungen, Online-Terminanfrage per WhatsApp / E-Mail / Telefon)
- `impressum.html`, `datenschutz.html`, `widerrufsbelehrung.html`, `nutzungsbedingungen.html` – Rechtliche Pflichtseiten
- `assets/css/` – Designsystem (`styles.css`) & lokal gehostete Schriftarten (`fonts.css`)
- `assets/js/main.js` – GKV-Krankenkassenrechner-Logik (90 Kassen) & WhatsApp/E-Mail-Termin-Assistent
- `assets/img/` – Alle Bilder & Logos (inkl. Adler-Logo, Wasserzeichen, Portrait, Partner- & Kassenlogos)
- `assets/docs/` – `Erstinformationen.pdf` & `GKV_Leistungsvergleich_06012026.pdf`
- `CNAME` & `.nojekyll` – Fertige GitHub-Pages-Konfiguration für `www.arnhold-grahovac.de`

---

## Umstieg von Wix auf GitHub Pages (Schritt-für-Schritt)

### 1. Kostenloses GitHub-Repository anlegen & Dateien hochladen
1. Erstelle auf [github.com](https://github.com) ein neues **Public Repository** (z. B. `arnhold-grahovac-webseite`).
2. Lade alle Dateien aus diesem Ordner hoch (entweder per Git oder direkt im Browser über **Add file → Upload files**).

### 2. GitHub Pages aktivieren
1. Öffne im Repository **Settings → Pages**.
2. Wähle unter **Build and deployment → Source**: `Deploy from a branch`.
3. Wähle Branch `main` und Ordner `/ (root)` → **Save**.
4. Unter **Custom domain** wird durch die Datei `CNAME` automatisch `www.arnhold-grahovac.de` erkannt (sonst dort eintragen).

### 3. Domain `arnhold-grahovac.de` auf GitHub Pages umstellen (DNS)
Wenn die Domain bisher bei Wix (oder z. B. IONOS / Strato / United Domains) verwaltet wird:
- **Wichtig:** Wenn die Domain direkt über Wix gekauft wurde, kannst du sie entweder dort belassen (nur Wix-Website-Abo kündigen, Domain behalten & DNS bearbeiten) oder per Auth-Code zu einem günstigen Registrar (z. B. Cloudflare Registrar, INWX, IONOS, Strato) umziehen – dort kostet eine `.de`-Domain meist nur ca. 5–12 €/Jahr.
- Trage bei deinem Domain-Registrar folgende DNS-Einträge ein (und entferne alte Wix-A-/CNAME-Records für `@` und `www`, **aber behalte unbedingt deine MX-/TXT-Einträge für `info@arnhold-grahovac.de`!**):

| Typ | Host / Name | Ziel / Wert |
|---|---|---|
| `CNAME` | `www` | `<DEIN-GITHUB-USERNAME>.github.io` |
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |

### 4. Kostenloses SSL/HTTPS aktivieren
Sobald die DNS-Umstellung aktiv ist (meist nach 15–60 Minuten), aktiviere in GitHub unter **Settings → Pages** das Häkchen bei **Enforce HTTPS**. Fertig!

---

## Spätere Pflege (ganz einfach)
- **Foto von Marvin Grahovac ergänzen:** Bild als `assets/img/marvin-grahovac.jpg` speichern und in `index.html` den markierten Monogramm-Block durch `<img src="assets/img/marvin-grahovac.jpg" alt="Marvin Grahovac" loading="lazy">` ersetzen.
- **Krankenkassen-Zusatzbeiträge aktualisieren:** Einfach in `assets/js/main.js` im Array `GKV_KASSEN` die Prozentsätze anpassen.
- **PDFs aktualisieren:** Neue Datei einfach unter demselben Namen in `assets/docs/` ersetzen.
