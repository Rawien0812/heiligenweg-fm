# Stappenplan: echte naam en eigen webadres

Bijgewerkt op 3 december 2026. Het busthema is al weg en de nieuwe look (wit/rood, "nu on-air") staat. Wat nog overblijft:
- de oude naam **"Heiligenweg FM"**: 66 regels in 13 bestanden, plus de deelafbeelding, de tv-app en `zenders.json`;
- het GitHub-adres **rawien0812.github.io/heiligenweg-fm**: in 7 bestanden.

**Doel:** één eigen naam, één eigen webadres (bijv. `naam.com`) en alles daaraan gelijk: site, tv-app, e-mail, deelkaartjes en social media. Nergens nog "github" in beeld.

---

## Fase 0 – Beslissen (Rawien)

1. **De naam**, met exacte spelling, bijvoorbeeld "Sarnami FM" of "Radio Xyz". Tips:
   - kort, makkelijk uit te spreken in het Nederlands en Sranan, en goed te typen;
   - controleer of de naam vrij is als **domein**, op **Instagram, Facebook, TikTok en YouTube**, en als **merk** (boip.int voor de Benelux, BIE voor Suriname);
   - check ook dat er geen bestaande radiozender in Suriname of Nederland zo heet.
2. **De domeinnaam.** Advies: **.com** als hoofdadres, wereldwijd herkenbaar.
   - Een .nl of .sr erbij is mooi; die stuur je door naar de .com.
   - .sr koop je bij een Surinaamse registrar, niet via Cloudflare.
3. **Het logo.** Zelf (laten) ontwerpen, of door Claude een strak woordmerk laten maken in de huidige stijl: het rode rondje met de afkorting, zoals nu "HFM".

## Fase 1 – Domein kopen (Rawien, ±15 minuten)

- Koop het domein via **Cloudflare → Domain Registration**. Je hebt daar al een account, en je betaalt de kostprijs: een .com kost ongeveer € 10 per jaar.
- Daarmee staat de DNS meteen in Cloudflare, waar ik het verder kan regelen.
- Maak daarna een **nieuw Cloudflare API-token** aan, want het oude is verlopen. Doe dat op dezelfde manier als vorige keer, maar dan voor het nieuwe domein. Dan kan Claude stap 2 helemaal zelf doen.

## Fase 2 – Eigen webadres koppelen (Claude, met jouw akkoord)

| Wat | Hoe |
|---|---|
| Site op `naam.com` | GitHub Pages "custom domain": een `CNAME`-bestand in de repo, en in Cloudflare een CNAME-record `naam.com` en `www` → `rawien0812.github.io` |
| Beveiligd (https, slotje) | In GitHub Pages "Enforce HTTPS" aanzetten; het certificaat is gratis en komt automatisch |
| Oude links | GitHub stuurt `rawien0812.github.io/heiligenweg-fm/...` dan **automatisch door** naar `naam.com/...`. Oude QR-codes en gedeelde links blijven werken |
| Tv-app downloaden | `tv.naam.com` (zoals nu `tv.rawgfx.com`) wijst naar de app. Downloader-code 8418252 blijft werken, want die wijst naar `tv.rawgfx.com`, en dat laten we doorsturen |
| Beheer | Blijft op `naam.com/beheer`, maar wordt verborgen voor Google (`noindex`) |
| www | `www.naam.com` stuurt door naar `naam.com` |

Daarna ziet niemand meer "github" in de adresbalk. De repo hoeft daarvoor **niet** hernoemd te worden. Dat kan later nog, maar is niet nodig.

## Fase 3 – Nieuwe naam overal doorvoeren (Claude)

- **Site:** titel, logo-letters, kopbalk, tv-modus, mini-speler, vergrendelscherm, deelkaartjes, "Credits"-regels en ©-regels.
- **Beheer:** logo, titels en de uitleg.
- **Tv-app-pagina** (`/app`), `tv/index.html`, `README.md` en `LICENSE`. Het copyright blijft op naam van **Rawien Paltoe**.
- **zenders.json:** titel, de "Gemaakt door…"-regel en de doneerkaart-teksten. Dat kun je ook zelf in beheer → Teksten.
- **Alle vaste adressen** (deel-tags, canonical, tv-app) worden `https://naam.com/`.

## Fase 4 – Er écht uitzien als een merk (Claude, deels met jouw beelden)

1. **Favicon en app-icoon.** Het logo in de browsertab, en een echt icoon als iemand de site op het beginscherm van de iPhone of Android zet. Dat ontbreekt nu nog.
2. **"Zet op beginscherm" als app (PWA).** De radio opent dan schermvullend zonder adresbalk, met je eigen naam en icoon, net als een echte app. Er is geen App Store nodig.
3. **Nieuwe deelafbeelding** voor Facebook en WhatsApp, met de nieuwe naam.
4. **Nieuw tv-startbeeld** en een tv-banner met de nieuwe naam. Jij levert die, of Claude maakt een versie in de huidige stijl.
5. **Eigen e-mailadres**, bijvoorbeeld `info@naam.com` of `studio@naam.com`:
   - gratis via **Cloudflare Email Routing**, en het komt binnen in je gewone Gmail;
   - zet het onderaan de site en op de doneerkaart.
6. **Over-ons- en privacypagina.** Een korte, nette pagina: wie je bent, wat de radio is, hoe de anonieme statistieken werken, en contact.

## Fase 5 – Tv-app (Claude; daarna één keer opnieuw installeren)

- **Appnaam, icoon, banner en startadres** (`naam.com/tv`) bijwerken in `tv-app/` en de GitHub-workflow.
- **Nieuwe app-code,** bijvoorbeeld `com.naam.tv` in plaats van `fm.heiligenweg.tv`.
- **Vaste ondertekeningssleutel.** Daarna installeren updates gewoon over de oude app heen, zonder verwijderen.
  - Die sleutel komt als geheim in GitHub. Dat doe ik **alleen met jouw uitdrukkelijke toestemming**.
  - Een vaste sleutel is ook nodig voor de Amazon Appstore.
- **Optioneel:** de app in de **Amazon Appstore** zetten. Dan zoeken mensen hem gewoon op naam op hun Fire TV, zonder Downloader en zonder "onbekende bronnen".

## Fase 6 – Buiten de site (Rawien)

- Social media-accounts met dezelfde naam en hetzelfde logo, met een link naar `naam.com`.
- De naam van je YouTube-kanaal, als je er een hebt.
- **Google Search Console** koppelen aan `naam.com`. Claude levert de sitemap en de controlecode. Dan vindt Google de radio op naam.
- PayPal.me en Tikkie mogen blijven zoals ze zijn.
- Nieuwe QR-posters en een deelkaart met `naam.com` en de Downloader-code. Claude kan die maken.

## Fase 7 – Testen en lanceren

1. Alles testen op iPhone, Android, Mac, Windows, Fire TV en tv-modus, en in beheer.
2. Oude links controleren: GitHub-adres, `radio.rawgfx.com`, `tv.rawgfx.com` en code 8418252.
3. De Facebook-deelkaart verversen via de Sharing Debugger.
4. Aankondigen:
   - mededeling op de site ("Wij heten nu …!");
   - een bericht op social media;
   - een WhatsApp-status met de nieuwe deelkaart.

---

## Kosten en tijd

| | Kosten | Tijd |
|---|---|---|
| Domein .com (Cloudflare) | ± € 10 per jaar | 15 min (Rawien) |
| Eigen e-mail (Cloudflare Email Routing) | gratis | 10 min |
| Https-certificaat | gratis | automatisch |
| Fase 2 t/m 5 (Claude) | – | ± 1 sessie |
| Amazon Appstore (optioneel) | gratis account | 1 à 3 dagen keuring door Amazon |

## Wat Claude van Rawien nodig heeft om te starten

1. De **naam**, met exacte spelling.
2. Het **domein**, gekocht in Cloudflare, en een **nieuw API-token** daarvoor. Je kunt de DNS ook zelf doen; Claude geeft dan de exacte regels.
3. Het **logo**, of een akkoord dat Claude een eerste versie maakt.
4. **Akkoord voor de vaste sleutel** van de tv-app (ja of nee).
