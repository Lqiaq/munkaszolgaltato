# ReadyMatch Design System

Forrás-referenciák: **Layer B — `aside.md`** (bright product-app kánon: fehér vászon,
tintafekete szöveg, lágy szürke squircle-felületek, hajszálvékony elválasztók,
semleges-első akcentushasználat). Layer A taste-skill nem volt telepítve a
gépen, ezért az `aside` komponens-anatómiáját és a router közös axiómáit
használom végrehajtási fegyelemként.

**Célközönség:** kékgalléros szakmunkás, középkategóriás Androidon, gyakran
kültéren, munka közben. Ez minden döntést felülír.

---

## 1. Atmosphere & Identity

**Egy jól megvilágított műhely hirdetőtáblája.** Nem toborzóportál-érzés, nem
céges HR-szoftver: gyakorlatias felület, ahol minden elem elsőre olvasható,
és semmi nincs ott dísznek.

A **signature** a *magabiztos üresség és az egyetlen dolgozó kék* kontrasztja:
a vászon szinte teljesen fehér, a szöveg tintafekete, a felületek lágy szürke
squircle-ök — és ebben a csendben egyetlen mély, munkás kék hordozza az összes
cselekvést. Az akcentus soha nem dekoráció; ha kéket látsz, ott tenni lehet
valamit.

A megjegyezhető pillanat: a **profil-teljességmérő**, ami kitöltés közben
láthatóan telik. A hosszú űrlapból így lesz haladás — ez az egyetlen hely, ahol
a felület megjutalmazza a felhasználót.

A felület **mindig világos**, akkor is, ha a telefon sötét módban van — a
célközönség napfényben nézi, és ott a világos vászon olvashatóbb.

**Amit tudatosan NEM csinálunk:** nincs illusztrációs pöttyözés, nincs
árnyék-orgia, nincs színes háttér a tartalom mögött. Napfényben olvasható
kontraszt és nagy érintőfelületek fontosabbak, mint bármilyen effekt.

**A légkör hét helyen jelenik meg** — és sehol máshol:

1. **Hero-háttér** — a műhelyfotó, három fátyollal. **Két helyen:** a
   nyitóoldalon és a belépett jelölt áttekintőjén. Ugyanaz a komponens
   (`HeroHatter`), mert a belépés nem vezethet másik termékbe.
2. **Oldalfej-sávok** — a publikus oldalak fejrésze mélykékből türkizbe hajló,
   17% alatti fedésű derengést kap.
3. **Beléptető felület** — asztali gépen duotónus fotó a bal hasábon, az
   űrlap mellett két halvány fényfolt és egy műszaki rajz négyzetrácsa.
4. **Sávos ritmus** — a szekciók felváltva ülnek fehér és `--accent-wash` alapon.
5. **Lapszéli rács** — a tartalomoszlop két oldalán, 5% fedéssel, `lg` fölött.
6. **Mélykék lábléc** — a lapot lezáró sötét tömb.
6b. **Munkáltatói hero** — sötét kártya duotónus fotóval, a belépett
   áttekintő fejrészében. ⚠️ Ez **kivétel**: itt színes/sötét háttér áll a
   tartalom mögött. Az indoklás a komponensnél.
7. **Szűrőpanel** — ugyanaz a halványkék→fehér átmenet, mint az oldalfejen.
   A panel a lap bal oldalán végigfut, tehát ez a leghosszabb összefüggő
   felület; ha ez fehér, az egész lap fehérnek hat. A **találati oldal marad
   tiszta fehér**, hogy a kártyák elváljanak tőle.

> ⚠️ **2026-09-03-i módosítás.** Korábban itt az állt, hogy a hero az egyetlen
> kivétel, és az alkalmazásban máshol nincs gradiens. Ezt az ügyfél kérésére
> oldottuk fel: *„folytassuk a többi oldalon is ezt a fehér alapot, és kicsit
> játsszunk a mélykék és a türkiz színekkel."*
>
> A valódi indok, ami miatt ez helyes döntés: a főoldalon kívül minden oldal
> nyers fehér lappal és egy csupasz címmel indult, és ettől úgy hatott, mintha
> a termék a főoldalnál véget érne.
>
> **A feloldás szűk.** A légkör mindig a tartalom alatt van, mindig fehérbe
> olvad, sosem visz 7:1 alá kontrasztot, és **sosem használ akcentusszínt**.

---

## 2. Color

Egyetlen akcentus: `--accent-primary`, egy telt, kissé tintás kék. Nem a
szokásos világos SaaS-kék — mélyebb és földhözragadtabb, hogy komolynak és
megbízhatónak hasson, ne startupos-nak; de elég élénk ahhoz, hogy a fehér
vásznon ne hasson nehéznek.

| Szerep | Token | Light | Dark | Használat |
|---|---|---|---|---|
| Surface/primary | `--surface-primary` | `#FFFFFF` | `#0B0C0D` | Fő háttér |
| Surface/secondary | `--surface-secondary` | `#F5F5F4` | `#16181A` | Kártyák, panelek, inputok |
| Surface/elevated | `--surface-elevated` | `#FFFFFF` | `#1E2124` | Modálok, lenyílók |
| Surface/sunken | `--surface-sunken` | `#FAFAF9` | `#08090A` | Oldalsáv, üres állapot |
| Text/primary | `--text-primary` | `#090B0C` | `#F7F7F6` | Címek, törzsszöveg |
| Text/secondary | `--text-secondary` | `#5C6063` | `#A3A7AA` | Segédszöveg, meta |
| Text/tertiary | `--text-tertiary` | `#8A8F93` | `#6B7073` | Tiltott, halvány |
| Border/default | `--border-default` | `#E3E3E1` | `#2C2F32` | Kártyakeret, elválasztó |
| Border/subtle | `--border-subtle` | `#EFEFED` | `#1F2225` | Lágy elválasztás |
| Border/strong | `--border-strong` | `#C9CAC7` | `#3D4144` | Input fókusz előtti keret |
| Accent/primary | `--accent-primary` | `#1F5FA8` | `#5B9BE8` | Gombok, linkek, aktív állapot |
| Accent/hover | `--accent-hover` | `#17497F` | `#7DB2EE` | Hover |
| Accent/soft | `--accent-soft` | `#EAF2FB` | `#16283D` | Kijelölt sor, badge háttér |
| Accent/wash | `--accent-wash` | `#F2F7FD` | — | **Csak a landing hero légkörsávja** |
| Status/success | `--status-success` | `#15803D` | `#4ADE80` | Kész, elfogadva |
| Status/warning | `--status-warning` | `#A16207` | `#FACC15` | Hiányos profil |
| Status/error | `--status-error` | `#B91C1C` | `#F87171` | Hiba, elutasítva |
| Status/info | `--status-info` | `#1B4D8F` | `#5B9BE8` | Tájékoztatás |
| Accent/deep | `--accent-deep` | `#10395F` | — | **Csak légkör és jelzővonal** |
| Accent/turquoise | `--accent-turquoise` | `#0E9AA7` | — | **Csak légkör és jelzővonal** |
| Accent/turquoise-soft | `--accent-turquoise-soft` | `#E6F6F7` | — | Halvány türkiz felület |

### Mélykék és türkiz — a légkör színei

Ez a kettő **nem cselekvésszín.** Gombra, linkre, aktív állapotra, jelölődobozra
soha nem kerül. Az `--accent-primary` marad az egyetlen szín, ami azt jelenti,
hogy *itt tenni lehet valamit* — ez a rendszer legfontosabb szabálya, és a
bővítés nem gyengítheti.

Hol jelenhetnek meg:

| Hely | Hogyan |
| --- | --- |
| Oldalfej-sáv | mélykék és türkiz derengés, 9% alatti fedéssel |
| Jelzővonal | 4px magas, mélykék→türkiz, a cím alatt és a beléptető kártya tetején |
| Beléptető háttér | két fényfolt + 14%-os opacitású négyzetrács |
| Oldalfej-címke (`overline`) | `--accent-deep` szöveg — rövid, nagybetűs, nem link |

**Amit tilos:** mélykék vagy türkiz gomb, kék-türkiz átmenet szövegen,
színes háttér törzsszöveg mögött, két gradiens egymás mellett.

### ⚠️ Világos mód, kötelezően

**A rendszer sötét beállítását szándékosan NEM követjük.** A `prefers-color-scheme`
nincs bekötve; a sötét tokenkészlet csak kézzel, `data-theme="dark"` mellett
aktiválható.

Indok:
- a célközönség **kültéren, napfényben** nézi a telefonját — ott a világos,
  magas kontrasztú felület olvashatóbb
- **bizalmi felület** (munkaajánlat): a világos vászon nyitottabbnak hat
- a `<meta name="color-scheme" content="light">` miatt a böngésző sem színezi
  sötétre az űrlapelemeket és a görgetősávot

Egy későbbi, felhasználó által kapcsolható sötét mód nem igényel újraírást —
a tokenek megvannak.

### Szabályok
- **Az akcentus kizárólag interaktív elemeken.** Dísznek soha.
- **Egyetlen kivétel:** `--accent-wash`, a landing hero halvány égkék sávja.
  Ez az egész alkalmazás egyetlen dekoratív felülete. Máshol nem használjuk.
- A mélységet **tonális eltolás + hajszálkeret** adja, nem színes háttér.
- Kontraszt: törzsszöveg min. **7:1**, segédszöveg min. **4.5:1** — a célközönség
  gyakran kültéren, tükröződő kijelzőn nézi.
- Új szín csak úgy létezhet, ha előbb bekerül ebbe a táblába.

---

## 3. Typography

**Egyetlen családot használunk.** Egy kékgalléros felületen a
betűtípus-variáció zaj, nem karakter.

### Font Stack
- **Primary:** `Geist, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`
- **Mono:** `"Geist Mono", ui-monospace, "SF Mono", monospace` — csak azonosítókhoz

### Scale

| Szint | Méret | Súly | Sormagasság | Tracking | Használat |
|---|---|---|---|---|---|
| Display | `clamp(2rem, 6vw, 3rem)` | 600 | 1.08 | -0.02em | Landing hero |
| H1 | 30px / 1.875rem | 600 | 1.15 | -0.015em | Oldalcím |
| H2 | 24px / 1.5rem | 600 | 1.25 | -0.01em | Szekciócím |
| H3 | 19px / 1.1875rem | 600 | 1.35 | 0 | Kártyacím |
| Body/lg | 18px / 1.125rem | 400 | 1.6 | 0 | Bevezető |
| Body | 16px / 1rem | 400 | 1.6 | 0 | Alapértelmezett |
| Body/sm | 15px / 0.9375rem | 400 | 1.5 | 0 | Másodlagos |
| Caption | 13px / 0.8125rem | 500 | 1.4 | 0.01em | Címke, meta |
| Overline | 12px / 0.75rem | 600 | 1.3 | 0.06em | Szekciócímke, nagybetűs |

### Szabályok
- **Törzsszöveg soha nem megy 15px alá.** (A generikus 14px itt kevés.)
- Max 2 betűcsalád. Súlyból csak 400/500/600 — bold nincs.
- Negatív tracking csak Display és H1 szinten.
- Magyar szöveg: kerüljük a nagybetűs blokkokat az ékezetek miatt; Overline
  kivétel, az rövid.

---

## 4. Spacing & Layout

Alapegység: **4px**.

| Token | Érték | Használat |
|---|---|---|
| `--space-1` | 4px | ikon–címke |
| `--space-2` | 8px | inline csoport |
| `--space-3` | 12px | belső mezőköz |
| `--space-4` | 16px | alap padding, mobil margó |
| `--space-5` | 20px | kényelmes belső köz |
| `--space-6` | 24px | kártya padding |
| `--space-8` | 32px | kártyacsoportok között |
| `--space-10` | 40px | szekció |
| `--space-12` | 48px | nagy szekcióváltás |
| `--space-16` | 64px | oldalszintű ritmus |
| `--space-20` | 80px | hero |

### Grid
- Max tartalomszélesség: **1180px**; szövegoszlop max **68ch**
- Mobil margó: `--space-4` (16px); tablet+: `--space-6`
- Breakpointok: `sm 640` · `md 768` · `lg 1024` · `xl 1280`

### Érintés — kötelező
- **Minden interaktív elem min. 48×48px** tényleges érintőfelület.
- Gombok közti minimális rés: `--space-2` (8px).
- Elsődleges cselekvés mobilon **teljes szélességű**.

---

## 5. Components

Sugár-rendszer (squircle-érzet, nem blob): `--radius-sm 8px` ·
`--radius-md 12px` · `--radius-lg 16px` · `--radius-pill 999px`.

### Button
- **Struktúra:** `<button class="btn btn--{variant} btn--{size}">{ikon?}{címke}</button>`
- **Variánsok:** `primary` (tömör akcentus) · `secondary` (szürke felület) ·
  `ghost` (keret nélkül) · `danger`
- **Méretek:** `md` 48px magas (alap) · `lg` 56px (mobil elsődleges) · `sm` 40px (csak asztali eszköztár)
- **Sugár:** `--radius-md`; a landing fő CTA-ja `--radius-pill`
- **Állapotok:** default · hover (`--accent-hover`, 150ms) · active (`scale .98`) ·
  focus-visible (2px akcentusgyűrű, 2px offset) · disabled (`--text-tertiary`, nincs pointer) ·
  loading (pörgő ikon, címke marad, `aria-busy`)
- **Akadálymentesség:** valódi `<button>`, `:focus-visible` mindig látható, min. 48px
- **Motion:** csak `background-color`, `transform`; 150ms ease-out

### Input / Field
- **Struktúra:** `<label>` + `<input|select|textarea>` + segédszöveg/hibaüzenet
- **Felület:** `--surface-secondary`, 1px `--border-default`, `--radius-md`, 48px magas
- **Állapotok:** default · hover (`--border-strong`) · focus (akcentuskeret + gyűrű) ·
  disabled · **error** (`--status-error` keret + üzenet, `aria-invalid`)
- **Akadálymentesség:** `<label for>` mindig; a hiba `aria-describedby`-jal kötve;
  placeholder soha nem helyettesíti a címkét

### Card
- **Felület:** `--surface-primary`, 1px `--border-default`, `--radius-lg`, `--space-6` padding
- **Variánsok:** `static` · `interactive` (hover: `--border-strong`)
- **Motion:** csak keretszín, 150ms

### Badge
- **Variánsok:** `neutral` · `accent` · `success` · `warning` · `error`
- Pill sugár, 13px/500, `--space-1`/`--space-3` padding

### A munkáltatói felület sűrűsége *(elv)*
- A **jelölti oldal böngészésre való**: levegős, kártyás, nagy érintőfelületek
- A **munkáltatói oldal munkaeszköz**: valaki végigfut egy listán, dönt, és
  továbbmegy. Ezért sűrűbb sorok, kevesebb kártya, több tabuláris szám
- **Nem kártyák, hanem egyetlen keret osztott sorokkal.** Így a szem
  függőlegesen tud haladni, és minden sor ugyanott kezdődik
- Soronkénti `hover` háttérszín — ez jelzi, melyik soron áll a szem
- ⚠️ **Nincs belépő animáció a listákon.** Egy szépen beúszó rangsor csak
  késleltetné azt, amiért a munkáltató idejött

### MunkaltatoFej
- **Struktúra:** overline (hol vagyok) → H1 (mi ez a lap) → egy mondat →
  opcionális jobb oldali jelvény vagy cselekvés
- Minden munkáltatói lap ezzel indul — ettől lesz belőlük egy eszköz

### Mérősor
- Számok **egy vonalon**, elválasztó hajszálvonalakkal, fölötte-alatta kerettel
- **Nem kártyák:** a szám nem külön tárgy, hanem a lap állapota egy pillantásra.
  Kártyákban mindegyik egyforma súlyt kapna, és a szem nem tudná, hol kezdje
- A címke **két sorba tördelve** érkezik, hogy a cellák magassága egyezzen —
  enélkül a számok nem állnának egy vonalon
- Keskeny képernyőn a szám kisebb: egy dátumérték 2rem-en két sorba törne
- **Minden érték valódi adatból.** Kitalált szám nem kerül ide

### Illeszkedés-jelző
- **Szám + sáv együtt.** A „74%" pontos, de nem mondja meg, hogy ez sok vagy
  kevés a lista többi eleméhez képest — a sáv egy pillantás alatt
  összehasonlíthatóvá teszi a sorokat
- A sáv **nem helyettesíti** a számot és az indoklást: a szín önmagában nem
  hordozhat jelentést (WCAG), ezért mindhárom ott van

### Fakított laphátter *(`.munkaltato-lap`)*
- A hero alatti tartalom mögött **ugyanaz a műhelyfotó**, szürkeárnyalatban,
  **13% fedéssel**, lefelé elhalványítva
- **Miért:** a hero után a lap nyers fehérbe váltott, és a kettő két külön
  oldalnak hatott. Ez a réteg összeköti őket
- **Kontraszt:** fehér alapon 13% fedés legfeljebb 0,87 fényességű pontokat ad,
  tehát a tintafekete törzsszöveg 12:1 fölött marad
- ⚠️ **Negatív `z-index` + `isolation: isolate` kötelező** a befoglalón. Enélkül
  a réteg a `body` fehér háttere MÖGÉ kerül, és a kép egyszerűen eltűnik —
  ugyanez a csapda a [[HeroHatter]]-nél is

### Fakított laphátter *(`.munkaltato-hatter`)*
- Ugyanaz a műhelyfotó az áttekintő mögött, kifehérítve — **a böngésző
  széléig**, tehát a sötét hero KÖRÜL is, a fehér margókban
- **`position: fixed; inset: 0`.** A tartalomoszlop 1180px, középre húzva: egy
  belül elhelyezett réteg sosem érne ki a lap széléig. A `100vw`-s kitörés
  viszont a görgetősáv szélességével túllógna, és vízszintes görgetést csinálna
- **Nem negatív z-index.** A háttér `z-0`, a tartalom `z-10`. A `body` fehér
  háttérrel rendelkezik, és a negatív rétegek mögé kerülnének — ebbe a
  projektben **háromszor** belefutottunk
- Fátyol 86% → 100% a képernyő 70%-áig. A legsötétebb pont is 0,85 fölötti
  fényességű, tehát a törzsszöveg kontrasztja 12:1 fölött marad
- ⚠️ **`sm` alatt halványabb és egyenletes** (93–96%): a réteg rögzített, tehát
  görgetéskor a tartalom a fátyol legvékonyabb része fölött vonul végig —
  mobilon, ahol sokat kell görgetni, a fotó minden szakasz mögé bejönne

### Munkáltatói hero *(⚠️ szabályszegés, tudatosan)*
- Sötét kártya (`--accent-deep`) **duotónus műhelyfotóval**, benne a fejrész és
  a mérősor, fehéren
- **Miért szegjük meg a saját szabályunkat** („nincs színes háttér a tartalom
  mögött", „a lábléc az egyetlen sötét felület"): ez az első, amit a munkáltató
  belépéskor lát, és **ő az, aki fizet**. Fehér lapon néhány szám és három
  szövegdoboz nem mondja meg, hogy ez komoly eszköz. A jelölti oldalnak van
  hero-fotója; a munkáltatóinak nem volt semmi
- **A fotó a teljes heron látszik.** A fátyol balról jobbra vékonyodik
  (93% → 74%): a cím és a mondat a bal oldali, erősebb sávban ül, a műhely
  viszont végig ott van. Vágni szabad — a kép `object-cover`
- **Alsó sötétítés a mérősor alá** (+68%): ha ott világos képrészlet esne a
  számok mögé, a fehér szöveg 3,5:1-re esne. Így a legvilágosabb képpont
  fölött is 7:1 fölött marad
- ⚠️ **`sm` alatt egyenletes 90%.** Keskeny képernyőn a hero minden pontján
  szöveg van, ott nincs hova vékonyítani

### Illeszkedés-megoszlás
- Három sor: **70% fölött · 40–69% · 40% alatt**, mindegyiknél a darabszám és
  egy vonal
- **Egyetlen színnel.** Volt egy többszínű pontrács (waffle) változat — kikerült:
  a színkód nem adott hozzá információt, csak zajt. A sorrend maga hordozza a
  jelentést, felülről lefelé csökkenő illeszkedéssel
- A vonal hossza a **legnépesebb sávhoz** viszonyul, nem a 100%-hoz: így a
  legkisebb érték is látszik

### Jelzőszámok *(a találati lista fölött)*
- Vízszintes sorban álló kis dobozok: nagy szám + halkabb címke, egy sorban
- **Nem nagy számlapok.** A DESIGN.md tiltja a számtömböt ott, ahol a szám nem
  a lap tárgya — itt a lista a tárgy, ez csak a mérete és a frissessége
- **Minden érték valódi adatból számolódik.** Beírt szám nem kerül ide: amint
  egy jelzőszám kitalált, a látogató a többit sem hiszi el
- ⚠️ **Átlagos válaszidő nem szerepelhet köztük**, amíg a kapcsolatfelvétel nem
  készült el. Az szolgáltatási ígéret lenne, nem adat

### KeresőMező
- Bal oldalt nagyító, jobbra törlés `X`, mellette **elsődleges „Keresés" gomb**
- A keresés magától is lefut 350 ms gépelési szünet után. **A gomb mégis kell:**
  aki beírt valamit, gombot keres, és enélkül nem tudja, történik-e valami.
  A gomb csak annyit tesz, hogy nem várja meg a késleltetést
- `<form role="search">`, tehát Enterre is működik

### Lapozó *(a találati lista alján)*
- **Linkekből áll, nem gombokból.** Minden oldalnak valódi URL-je van, tehát
  megosztható, könyvjelzőzhető, és a vissza gomb is oda visz, ahol jártunk
- Balra „Előző", jobbra „Következő", köztük a számsor. A számok 48×48px
- **A nyilak a lista két végén nem tűnnek el, csak elhalványulnak** (`<span>`
  lesz belőlük): ha kikerülnének, a másik nyíl odaugrana a helyükre
- `sm` alatt a számsor eltűnik, helyette „2 / 8. oldal" — telefonon nyolc apró
  szám egymás mellett nem célozható
- Hét oldal fölött szűkítünk: első, utolsó, és az aktuális körüli egy-egy,
  a többi helyén hármas pont
- **Szűrő-, keresés- vagy rendezésváltáskor az `?oldal` törlődik.** Enélkül a
  harmadik oldalon állva egy új szűrő üres listát adna, és a látogató azt
  hinné, nincs találat
- Elavult vagy kézzel átírt oldalszám a legutolsó érvényes oldalra korlátozódik

### FilterChip *(a keresés magja)*
- Be/ki kapcsolható pill; aktívan `--accent-soft` háttér + akcentus keret
- Valódi `<button aria-pressed>`; min. 40px magas, 48px érintőfelület

### ProgressMeter *(a signature)*
- Vízszintes sáv + százalék; `--accent-primary` kitöltés `--surface-secondary`-n
- `role="progressbar"` + `aria-valuenow`
- **Motion:** `transform: scaleX()` 300ms `ease-in-out` — soha `width`

### EmptyState
- Lucide ikon (24px, `--text-tertiary`) + cím (H3) + magyarázat (Body/sm) + opcionális CTA
- Minden lista-nézetnek kötelező üres állapota van

### VisszaLink
- **Struktúra:** `<Link>` + `ArrowLeft` ikon + címke
- **Használat:** minden zsákutca-oldal tetején (belépés, regisztráció)
- **Miért kell:** a fejléc szóvédjegye nem elég — nem néz ki gombnak, és
  mobilon nem egyértelmű, hogy kattintható. Kivezető út nélkül a felhasználó
  a böngésző vissza gombjára kényszerül.
- **Magasság:** 48px, hogy az érintésszabály itt is teljesüljön

### OldalFej *(publikus oldalak fejrésze)*
- **Struktúra:** `.oldalfej` sáv → opcionális overline-címke → H1 → **jelzővonal** → bevezető
- **Légkör:** mélykék + türkiz derengés, `--accent-wash`-ból fehérbe
- **Jelzővonal:** 4×56px, `--radius-pill`, mélykék→türkiz. Ez a rendszer
  aláírás-részlete: ettől látszik egy családnak a több oldal
- **Hol:** munkalehetőségek · hogyan működik · ügyfélszolgálat · adatkezelés
- **Nem interaktív**, ezért nincs rajta akcentusszín és nincs hover-állapota

### BelepteteKeret *(belépés, regisztráció, jelszó)*
- **Osztott elrendezés `lg` fölött:** pontosan félbe vágva — balra duotónus
  fotó, jobbra az űrlap. Alatta a képoldal eltűnik, és marad a
  `.belepteto-hatter`
- **Képoldal:** `.belepteto-kep`, benne a szóvédjegy fent, egy rövid mondat
  lent — mindkettő fehéren. **Ez a rendszer egyetlen fotós felülete a hero-n
  kívül**
- **Duotónus:** a fotó `grayscale(1)`, fölötte mélykék `mix-blend-mode: color`,
  fölötte sötétítő átmenet. A rétegsorrendet z-index adja, mert a `::before` a
  DOM-ban a kép elé kerül, és különben a fotó takarná
- **Kontraszt:** az alsó sötétítés 92%-ig megy, így a legvilágosabb képpont
  fölött is 7:1 fölött marad a fehér szöveg
- **Nincs kártya.** A jobb oldali hasáb maga a felület — kártyát tenni rá
  dobozt dobozba tenne. (Korábban emelt kártya volt margóvonalakkal; az
  osztott elrendezés kiváltotta mindkettőt.)
- **Miért `lg` alatt nincs kép:** telefonon lenyomná az űrlapot a hajtás alá,
  és 138 kB-ot töltene le olyasmiért, ami ott nem fér el. A szóvédjegy ilyenkor
  az űrlap fölé kerül
- **Szerkezet az űrlaposzlopban:** `VisszaLink` → overline → H1 → egy mondat →
  űrlap → [[Elválasztó]] → másodlagos gomb a másik fiókútra
- **Szélesség:** `keskeny` 420px (belépés, jelszó) · `szeles` 480px (regisztráció)
- ⚠️ **A mondat a képen nem tartalmazhat számot**, amit nem tudunk igazolni.
  A minta, amiről ez az elrendezés készült, „Több mint 4 200 nyitott pozíció"-t
  írt — nálunk húsz mintapozíció van, tehát ez hazugság lenne

### Elválasztó
- Vízszintes vonal középen felirattal („vagy"), `--border-default`
- **Mire való:** két gomb egymás alatt egyenrangúnak látszik. Ez a vonal
  megmondja, hogy a második nem a folytatás, hanem alternatíva
- `aria-hidden`: vizuális tagolás, a képernyőolvasónak nem mond semmit

### HeroHatter *(nyitóoldal + belépett áttekintő)*
- **Struktúra:** `hero-muhely.webp` (`fill`, `object-[70%_center]`) + három
  fátyolréteg, mind negatív `z-index`-en
- **Fátylak:** mobilon egyenletes, erős fehér (a szöveg a kép fölött fut, nincs
  hova elhúzódni) · asztali gépen balról 97%-ról jobbra 58%-ra oldódik, tehát a
  cím mögött szinte fehér, a mockup körül viszont látszik a műhely · végül egy
  `multiply` égkék tónus, ami a fotót a rendszer színeibe köti
- **Fotóátlátszóság:** 45% mobilon, 70% `md` fölött
- **Befoglaló:** `relative isolate overflow-hidden`. Az `isolate` **nem
  opcionális**: a `body` fehér háttérrel rendelkezik, és nélküle a negatív
  z-indexű rétegek MÖGÉ kerülnek — a fotó nyomtalanul eltűnik. (A nyitóoldalon
  ez sokáig véletlenül működött, majd egy nem kapcsolódó változtatásnál
  elszállt.)
- **Hol:** nyitóoldal hero · `/jelolt` áttekintő fejrésze. A belépett fejrész
  ezért **nem** `.oldalfej` — a kettő egymásra rakva zavaros lenne
- **Miért egy komponens:** két helyre bemásolva előbb-utóbb elcsúsznának, és a
  belépés egy másik felületre vezetne

### Nyelvválasztó
- **Két lépés:** legördülőből a nyelv, a megjelenő soron rádiógombokkal a szint
- **Szintek:** Alapszint · Középszint · Felsőfok — mindegyik alatt egy gyakorlati
  mondat („Elboldogulok a munkahelyen"). Nem A1–C2: a célközönség nem
  nyelvvizsgára készül
- **Miért legördülő, ha a szakmáknál chipek vannak:** tizennyolc nyelvből a
  legtöbb ember egyet-kettőt tud, tehát a chipsor itt üres választásokkal
  töltené a képernyőt. A szakmáknál fordítva van — ott a böngészés a lényeg
- **Valódi rádiógombok** `fieldset`/`legend`-del: egy nyelvhez egy szint
  tartozik, és nyílbillentyűvel is váltható. A rádió `sr-only`, a látható elem
  a címke — de a fókusz az igazi vezérlőn van
- Chipmagasság 48px, ahogy a [[FilterChip]]-nél
- **Nem szabad szöveg:** a szűrés miatt. Beírva ugyanaz a tudás ötféleképpen
  érkezett be, és nem lehetett rá keresni

### Profilkép-mező
- **Struktúra:** 112px-es squircle előnézet + „Kép feltöltése" · „Eltávolítás"
- A kép **a böngészőben** lesz 320×320-as, középre vágott JPEG (~30 kB), és
  `data:` URL-ként utazik az űrlappal — fájltárolónk nincs
- A fájlválasztó `sr-only`, a `<label>` a látható vezérlő. Így a gomb a rendszer
  gombjaival egyezik, és a 48px-es érintőfelület is teljesül
- **Nem `next/image`:** `data:` URL-en nincs mit optimalizálni
- **A munkáltató nem látja** — sem a rangsorban, sem a jelöltkeresésben.
  Az arckép a jelölt saját profilját teszi teljessé; a rangsor arc nélkül marad,
  hogy a sorrendbe ne szólhasson bele az, ami nem tartozik a munkára

### Felületi nyelvválasztó *(`components/nyelvvalaszto.tsx`)*
- **Nem azonos** a fenti Nyelvválasztóval — az a profil nyelvtudás-mezője, ez a
  felület nyelvét váltja (magyar · angol · ukrán)
- Gomb: földgömb ikon + kétbetűs jel (`HU`/`EN`/`UA`) + nyíl; lenyíló menü
- A menüben **minden nyelv a saját nyelvén** áll („Українська", nem „Ukrán") —
  aki az oldal mostani nyelvét nem érti, a sajátját akkor is felismeri
- Ugyanarra az oldalra visz a másik nyelven, a keresési paraméterekkel együtt
- **Két helyen:** a fejlécben, és a láblécben — belépve mobilon nincs felső
  sáv, az alsó menübe pedig már nem fér
- **A fejlécben a sor legvégén áll**, a regisztráció (belépve: a kilépés)
  után, egy halvány függőleges vonallal elválasztva. Nem menüpont, hanem
  beállítás — a linkek és a gombok között elveszett
- Kattintás kívülre vagy Escape bezárja; `aria-expanded`, `hreflang`, `lang`
- A menü linkjei a nyers `next/link`-et használják, nem a nyelvtudatos
  `Link`-et — az a magyar (előtag nélküli) célt az aktuális nyelvre fordítaná

### JelszóMező *(`components/jelszo-mezo.tsx`)*
- Jelszómező **élő erősségjelzővel** — regisztráció és új jelszó
- Négyrészes sáv (piros → sárga → zöld) **és** szöveges szint mellette: a
  szín nem hordoz egyedül jelentést
- Alatta egyetlen mondat: üresen a tipp, gépelés közben a legelső hiba
- Megjelenítés-kapcsoló (szem ikon): telefonon a legtöbb elgépelés abból jön,
  hogy a látogató nem látja, mit ír
- **Nincs `aria-live`** — minden leütésnél felolvasná az állapotot. A leírás
  `aria-describedby`-jal kötött; a végső ítéletet a szerver hibaüzenete adja
- ⚠️ Csak kényelem: a szerver ugyanazzal a függvénnyel utasít el

### Megkeresés-mockup *(`components/hero-mockup.tsx`, csak a nyitóoldalon)*
- Telefonkeretben egy **megkeresés**: „{cég} szeretne beszélni veled", a
  pozíció, a bér, és alatta **a jelölt feltételei, egyenként kipipálva**
- **A fejléce hirdetési felület:** „Szeretnél itt szerepelni? Vedd fel velünk
  a kapcsolatot →" (megafon ikon, az ügyfélszolgálatra visz). Ez a mockup
  egyetlen kattintható része — az `aria-hidden` csak az illusztrációt
  takarja, a linket nem
- Ez a fordított keresés pillanata: a látogató *látja*, miért talált rá a
  munkáltató. A pipák lépcsőzetes érkezése (`.feltetel-pipa`) adatot kódol,
  nem dísz
- A kártyák 4,2 másodpercenként váltanak; a korábbi lüktető csengő kikerült —
  nem hordozott információt
- ⚠️ **Belépve nem jelenik meg.** A jelölti áttekintőn úgy nézne ki, mintha
  valódi megkeresés érkezett volna. Ott a saját adataiból épülő állapotkártya
  áll: „Ez alapján találnak meg"

### Lenyíló *(gyakori kérdések)*
- **Struktúra:** `<button aria-expanded aria-controls>` + `role="region"` panel
- **Nyitás:** a keret magassága **mért értékre** animál (260ms), a szöveg
  közben fentről lecsúszik (`translateY(-8px) → 0`) és felúszik (`opacity`),
  70ms késleltetéssel — így a keret egy hajszállal előrébb jár
- **Nem natív `<details>`:** az pattanásszerűen nyílik, animálni nem lehet
- **Nem `0fr → 1fr` rácstrükk:** magasság nélküli rácsban az `fr` nem oszt el
  semmit, a sor mindkét állapotban nullára esik össze
- **Elválasztó:** hajszálvonal (`--border-default`) a kérdés alatt, a
  szövegkezdethez behúzva (`mx-6`), fölötte-alatta 16-16px. A kérdés és a
  válasz azonos méretű szövegblokként egybefolyt; a vonal megmondja, hol
  ér véget az egyik. `--border-subtle` fehér kártyán szinte eltűnik
- Ikon: `Plus`, nyitva 45°-kal elfordulva és akcentusszínű

### Sáv *(sávos ritmus)*
- **Struktúra:** teljes szélességű `.sav` → benne a szokásos 1180px-es oszlop
- **Variánsok:** `sav` (fehér) · `sav-halvany` (`--accent-wash`, hajszálkerettel)
- **Használat:** szekciónként **felváltva**, hogy a lap fejezetekre tagolódjon
- **Miért:** minden oldal egyetlen, végtelen fehér lap volt. Nem a dísz
  hiányzott, hanem a tagolás — a szem nem talált fejezethatárt
- **Az elrendezés nem változik:** csak a háttér fut ki a képernyő széléig

### Lapszéli rács
- **Osztály:** `.lap-racs` a `main`-en; a rács a `::before`-ban ül, `z-index: -1`
- 34px-es négyzetháló, `--accent-deep`, **5% fedés**
- Maszk: a tartalomoszlop mögött (26–74%) teljesen eltűnik — így egyetlen betű
  kontrasztját sem rontja
- **`lg` alatt kikapcsol:** keskeny képernyőn nincs szabad szél, ott csak zaj lenne

### Mélykék felületek
- `--accent-deep` alap, fehér szöveg (mért kontraszt: **11,8:1**)
- **Öt helyen:** a **lábléc**, a **fejlécsáv** (`.melykek-sav`), a
  **munkáltatói hero**, a nyitóoldal meg a Hogyan működik oldal
  **munkáltatói sávja** (`.melykek-lablec` szakaszként), és a nyitóoldal
  **záró kártyája** (`.zaro-kartya`: türkiz derengés a jobb felső sarokban,
  halvány rács a jobb szélen, a szöveg a sötét bal oldalon). A fejléc és a lábléc
  közrefogja a fehér tartalmat, mint egy keret
- **A munkáltatói sáv miért mélykék:** a nyitóoldal két közönségnek szól. A
  jelölt útja világos kártyákon, a munkáltatóé ugyanabban a mélykékben, mint
  a munkáltatói felület — így a két közönség vizuálisan is elválik, és a
  munkáltató már a nyitóoldalon látja, milyen színű világba lép be. A sávban
  a gomb fehér alap + mélykék felirat, a felirat-címke türkiz
- **A fejléc görgetés közben a helyén marad** (`sticky top-0 z-20`), belépve és
  kilépve egyaránt. Korábban csak az `AppNav` volt ragadós, a publikus fejléc
  elgörgött — a két állapot máshogy viselkedett
- ⚠️ **A fejléc kilépve is mélykék.** A publikus oldalak és a belépett felület
  ugyanazt a sávot kapják — a látogató nem vált „másik termékre" a belépéssel.
  A sötét sávon az elsődleges gomb **fehér alap + mélykék felirat**, mert az
  akcentuskék gomb mélykéken alig válik el
- Bal oldalt névjegy + jelzővonal (itt fehérből türkizbe, mert sötéten a
  mélykék vége nem látszana), jobb oldalt a linkrács
- Alul elválasztott sávban a fejlesztési figyelmeztetés
- **Miért:** az oldal sehol nem ért véget — a tartalom után fehér jött, aztán
  még több fehér. A sötét tömb lezárja a lapot
- **Belépve is ez a lábléc.** Korábban a belépett felületnek külön, halvány
  láblece volt, ami asztali gépen el is tűnt — a lap ott a semmibe ért. Mobilon
  a **Kilépés** is itt kap helyet: az alsó fix sávba nem fér ki, asztali gépen
  pedig a fejlécben van

### AppNav
- Mobil és tablet (**1024px alatt**): alsó fix sáv, 4–5 elem, ikon + 12px
  címke, 56px magas. A felső sáv csak 1024px-től jön: ukránul a sora ~1070px
  széles, 768-on a lap oldalra görgethető lett tőle
- 1024–1279px között a szerepkör-felirat és a menüpontok ikonja elmarad, az ügyfélszolgálatnak csak
  az ikonja látszik (`aria-label`-lel)
- Asztali: felső sáv, bal logó, középen szekciók, jobbra ügyfélszolgálat és
  kilépés, majd **függőleges elválasztó után a nyelvválasztó** — a sor
  legvégén, ugyanúgy, mint a publikus fejlécben
- **A sorrend a termékmodellt követi (fordított keresés):**
  - jelölt: Áttekintés · **Profilom** · Értesítések · Munkák · Jelentkezéseim —
    a profil a második, mert az hozza el a munkáltatót; a böngészés hátul
  - munkáltató: Áttekintés · **Jelöltkeresés** · Pozícióim · Értesítések —
    a keresés a második, mert azért fizet
- Az aktív pontot **nyelvi előtag nélkül** nézzük (`/en/jelolt` = `/jelolt`)
- Aktív elem: akcentus ikon + címke, nem háttérszín
- **Belépve ez a fejléc mindenhol.** A munkalehetőségek, az ügyfélszolgálat és
  az adatkezelés publikus útvonalon él, de a belépett felhasználónak ezek is a
  termék részei: a `PublicHeader` belépve átadja a helyét az `AppNav`-nak. Ha
  nem így lenne, a menü minden átlépéskor megváltozna — eltűnnének a szekciók,
  a „Profilom"-ból „Saját oldalam" lenne, az „Áttekintés"-ből „Főoldal"
- A láblécnek belépve `pb-14` kell mobilon: alatta fut az alsó fix navigáció

### A belépett felület kerete
- A `main` **nincs a tartalomoszlopra szorítva** — pontosan úgy, ahogy a
  publikus oldalakon. A szélességet az egyes oldalak adják meg
  (`mx-auto max-w-[1180px] px-4 md:px-6`)
- **Miért:** amíg a keret szorított, a jelölti áttekintő hero-fotója mellett
  fehér sáv maradt, és a belépett oldal megint másik terméknek látszott. Így a
  teljes szélességű elemek — hero, sávok — ki tudnak futni a képernyő széléig
- A lábléc a `main`-en **kívül** van, teljes szélességben
- Mobilon a keret alján `pb-14` (56px): az alsó fix navigáció alá ne csússzon
  a lábléc

---

## 6. Motion & Interaction

| Típus | Idő | Easing | Használat |
|---|---|---|---|
| Micro | 150ms | `ease-out` | gomb, chip, hover |
| Standard | 250ms | `ease-in-out` | panel, tab, mérősáv |
| Emphasis | 400ms | `cubic-bezier(0.16, 1, 0.3, 1)` | lépésváltás a profilkitöltőben |

### Szabályok
- Csak `transform`, `opacity`, `background-color`, `border-color`. Layout-tulajdonságot soha.
- Minden interaktív elemnek van hover + active + focus-visible állapota.
- **Slop-tilalom:** ha egy mozgás nem jelez állapotváltást vagy affordanciát, nem kerül bele.
- **Egyetlen kivétel a layout-tilalom alól:** a [[Lenyíló]] `height`-je. Nincs
  `transform`-alapú megoldás, ami ne torzítaná a szöveget (a `scaleY` széthúzza
  a betűket). A kivétel szűk: kis elem, nem görgetés közben fut, és a szem
  amúgy is a tartalom `transform`-ját követi, nem a keretét.
- **Az illeszkedés-sávok betöltéskor a saját értékükre nőnek ki** (520ms,
  soronként 45ms lépcsővel). Ez megfelel a slop-tilalomnak, mert **információt
  hordoz**: statikus sávsorban a szem leolvassa a számokat, kinövő sávoknál
  viszont *látja*, mennyivel jobb az első a másodiknál — és pont ezért fizet a
  munkáltató. `scaleX`, tehát nem tördel újra semmit.
- **A nyitóoldalon három mozgás van, és ez a felső határ:** a
  megkeresés-mockup (kártyaváltás + lépcsőzetes pipák — a párosítás
  pillanata), a szakmaszalag (a kínálat szélessége), és a **görgetési
  feltűnés** (`.gorgetve-feltunik`): a hero alatti szakaszok belépéskor 24px-ről
  előúsznak, átlátszóból teljesre. Ez utóbbi tisztán CSS
  (`animation-timeline: view()`), a görgetés hajtja; ahol a böngésző nem
  ismeri, vagy csökkentett mozgás van beállítva, a szakasz egyszerűen ott van.
  Minden más álló.
- **A szabály nem „egy animáció laponként", hanem „minden animáció kódoljon
  adatot".** A munkáltatói áttekintőn a sávok a rangsor különbségeit és a
  megoszlás arányait mutatják. Díszítő mozgás nem kerülhet a felületre.
- `prefers-reduced-motion: reduce` → minden nem-esszenciális animáció kikapcsol.

---

## 7. Depth & Surface

**Stratégia: `mixed` — elsődlegesen tonális eltolás + hajszálkeret, árnyék csak lebegő rétegen.**

Indoklás: olcsó Android-kijelzőn és napfényben az árnyék alig látszik, a
tonális eltolás viszont igen. Az árnyékot ezért csak arra tartjuk fenn, ami
tényleg a tartalom *fölött* van.

| Réteg | Kezelés |
|---|---|
| Vászon | `--surface-primary` |
| Kártya, input | `--surface-secondary` + 1px `--border-default` |
| Oldalsáv, üres terület | `--surface-sunken` |
| Lenyíló, modál, alsó sáv | `--surface-elevated` + `0 8px 24px rgba(9,11,12,0.12)` |
| Elválasztó | 1px `--border-subtle` |

---

## 8. Nyelvi szabályok *(projektspecifikus kiegészítés)*

A célközönség miatt a szöveg is designdöntés:

- **Tegeződve, egyszerűen.** „Add meg", nem „Kérjük, adja meg".
- **Nincs HR-zsargon.** Nem „kompetencia-portfólió", hanem „mit tudsz".
- **Magyarul nincs angol szó**, ha van magyar: *jelentkezés*, nem *apply*.
  Kivétel a márkanév: **ReadyMatch** minden nyelven így marad. Ragozásnál
  kötőjellel („ReadyMatch-en"), vagy úgy fogalmazunk, hogy ne kelljen ragozni.
- Hibaüzenet mindig megmondja, **mit kell tenni**, nem azt, mi történt.
- Ikon soha nem áll önmagában címke nélkül a fő navigációban.

### ⚠️ A modell szövegszabálya — 2026-09-22 óta

**A ReadyMatch fordított keresés.** A jelölt azért regisztrál, hogy
**megtalálják**: megadja, mennyit szeretne keresni és mivel foglalkozna, és
utána a profilja dolgozik helyette. A munkáltató pontos szűrés után **fizet
azért, hogy megkapja a legalkalmasabbakat** — a feltételek és a személyiség
alapján.

⚠️ **Ez a táblázat 2026-09-22-én megfordult.** Előtte a termék állásportál
volt, és épp az ellenkezője volt tilos. Ha régi szöveget látsz, ami a
böngészést és a jelentkezést teszi a fő útnak, az az előző modell nyelve.

| Ne *(az állásportál nyelve)* | Helyette |
|---|---|
| „Böngéssz a munkák között" — mint fő cselekvés | „Add meg, mit szeretnél — és megtalálnak" |
| „Jelentkezz egy kattintással" — mint fő ígéret | „Egyszer kitöltöd, és a profilod dolgozik helyetted" |
| „Te keresel állást" | „A munkáltató keres, és rád talál" |
| „Hirdess, és várd a jelentkezőket" *(munkáltatónak)* | „Szűrj, és kapd meg a legalkalmasabbakat" |

**A böngészés és a jelentkezés megmaradt** — mellékút, ahogy az ügyfél
fogalmazott: *„a sima keresés csak mellékfunkció"*. Ott, ahol tényleg erről
van szó (a Munkalehetőségek oldalon), természetesen lehet róla beszélni —
csak ne ez legyen az első, amit a látogató a termékről megtud.

### Amit soha nem ígérünk

- **Eredményt.** Nem „biztos munka", nem „garantáltan megtalálnak". A
  termék azt ígéri, hogy *láthatóvá tesz* a jó munkáltatónak — nem azt,
  hogy felvesznek.
- **Olyan funkciót, ami még nincs kész.** A személyiség alapú párosítás a
  termék része, de a tesztek még nem készültek el. Ahol erről szó esik, ott
  **„Hamarosan"** jelvény áll mellette — ugyanaz, amit a többi, még nem kész
  funkciónál is használunk.

> A modell a fejlesztés során **háromszor** változott. Új szöveg írásakor ezt
> a szakaszt kell átfutni.

### Többnyelvűség *(magyar · angol · ukrán)*

- **A magyar a forrás.** Új szöveg előbb a `lib/i18n/szotar/hu/` névtereibe
  kerül; az angol és az ukrán típusa ebből származik, tehát fordítás nélkül nem
  fordul le.
- **Beégetett szöveg nincs a komponensekben.** A közös UI-komponensek
  (`VisszaLink`, `ProgressMeter`, `Elvalaszto`, `IlleszkedesJelzo`,
  `KeresoMezo`) a feliratukat **kötelező** propként kapják — magyar alapérték
  nem szivároghat át egy angol oldalra.
- **A szórend nyelvenként más.** Szótárdarabokat soha nem fűzünk össze;
  helyőrző van (`{n}`, `{ceg}`) és `kitolt()`. Szám utáni főnévhez `tobb()` —
  az ukrán háromféleképpen ragoz.
- **Törzsadat:** az érték (szakma, műszak) magyar marad az adatbázisban, csak a
  címke fordul. A megyék és a települések tulajdonnevek — nem fordulnak.
- **Megszólítás:** magyarul tegeződve, angolul közvetlen „you", ukránul „ти".
- **Hosszabb szövegre kell tervezni.** Az ukrán és az angol felirat gyakran
  hosszabb a magyarnál — gomb, címke, menüpont ne legyen fix szélességű.
