# BRF Glasbruksgatan i Limhamn – hemsida

Statisk hemsida (HTML, CSS och JavaScript) – ingen WordPress, ingen databas.
Den kan läggas upp på vilket webbhotell som helst, eller gratis på GitHub Pages / Netlify.

## Ladda upp

Ladda upp allt i mappen till webbhotellet (one.com), **utom** `.git` och `README.md`.
Glöm inte den dolda filen `.htaccess` – den sköter https, felsidan och omdirigeringar från gamla WordPress-adresser.

## Struktur

| Fil / mapp | Innehåll |
|---|---|
| `index.html` | Startsida |
| `nyheter.html` | Alla nyheter med arkiv per månad |
| `nyinflyttad.html` | Dokument för nyinflyttade |
| `stadgar.html` | Stadgar |
| `blanketter.html` | Blanketter |
| `om-oss.html` | Om föreningen och huset |
| `galleri.html` | Bildgalleri med helskärmsvisning |
| `kontakt.html` | Kontaktuppgifter och karta |
| `integritetspolicy.html` | Integritetspolicy |
| `css/style.css` | All design (färger överst i filen) |
| `js/data.js` | **Nyheter, dokument och blanketter – här uppdaterar du innehållet** |
| `js/main.js` | Meny, sök, galleri m.m. |
| `bilder/`, `dokument/`, `fonts/` | Bilder, PDF:er och typsnitt |
| `.htaccess` | Serverinställningar för one.com |
| `404.html`, `robots.txt`, `sitemap.xml` | Felsida och filer för sökmotorer |

## Lägga till en nyhet

Öppna `js/data.js`, kopiera ett nyhetsblock och klistra in det **överst** i `news`-listan.
Ändra `id`, `date`, `title`, `excerpt` och `body`. Nyheten syns direkt på startsidan och nyhetssidan och går att söka efter.

## Lägga till ett dokument eller en blankett

Lägg PDF:en i `dokument/` och lägg till en rad i `newcomerDocs` eller `forms` i `js/data.js`.

## Byta bilder

Ersätt filerna i `bilder/` med samma namn: `header.jpg` (stora bilden på startsidan),
`fasad.jpg` (huset), `galleri-1.jpg`, `galleri-2.jpg`. Fler galleribilder läggs till i `galleri.html`.
