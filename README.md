# ReadyMatch

Munkaerő-közvetítő webalkalmazás kékgalléros szakembereknek, magyar piacra —
magyarul, angolul és ukránul. **Fejlesztés alatt.**

## Mi ez

**Fordított keresés.** A jelölt nem böngészik és pályázik, hanem egyszer
megadja, mennyit szeretne keresni, mivel foglalkozna és hol — és a
**munkáltatók találnak rá**. A munkáltató pontos szűrés után megkapja a
legalkalmasabb jelölteket, rangsorolva és indokolva.

| Oldal | Mi történik |
| --- | --- |
| **Jelölt** | Strukturált profilt tölt ki (szakma, bérigény, hely, műszak, szállás). Egy kapcsolóval eldönti, megtalálhatják-e. |
| **Munkáltató** | Beállítja, kit keres, és látja, kik felelnek meg — feltételek szerint szűrve, illeszkedés szerint rangsorolva. |
| **Mellékút** | A böngészés és a jelentkezés megmaradt: a jelentkezőket a munkáltató szintén rangsorolva kapja. |

Önéletrajz nincs a termékben: strukturált profil van helyette. A modell
szövegszabályai a `DESIGN.md` 8. szakaszában vannak — új szöveg előtt olvasd el.

## Indítás

Az alkalmazásnak **Turso**-adatbázis kell (ingyenes szint elég). Fájl alapú
SQLite szándékosan nincs — lásd lentebb.

```bash
npm install
cp .env.local.example .env.local   # majd töltsd ki a Turso-adatokkal
npm run db:migrate                 # séma létrehozása
npm run db:seed                    # tesztadat
npm run dev                        # http://localhost:3000
```

Tesztfiókok a seed után — jelszó mindenhol `tesztjelszo123`:
`jelolt1@teszt.hu` … `jelolt10@teszt.hu` · `ceg@teszt.hu` · `admin@teszt.hu`

> A seedelt profilok kitaláltak. **Valódi jelölti adat csak az adatkezelési
> tájékoztató elkészülte után kerülhet be.**

## Telepítés Vercelre

1. Hozz létre **két** Turso-adatbázist: egyet fejlesztésre, egyet a bemutatóra.
   Így a helyi kísérletezés nem írja felül azt, amit az ügyfél lát.
2. A Vercel projekt beállításainál vedd fel a bemutató adatbázis adatait
   környezeti változóként: `TURSO_DATABASE_URL` és `TURSO_AUTH_TOKEN`.
3. A sémát és a tesztadatot **helyből** töltsd fel a bemutató adatbázisba:
   állítsd át a `.env.local`-t arra, futtasd a `db:migrate` és `db:seed`
   parancsot, majd állítsd vissza.

A build nem igényel élő adatbázist — a kapcsolat csak az első valódi
lekérdezéskor épül fel.

### Környezeti változók

| Változó | Kötelező | Mire |
| --- | --- | --- |
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | igen | az adatbázis |
| `NEXT_PUBLIC_SITE_URL` | élesben igen | a nyilvános cím — ebből épül a sitemap, a canonical és a megosztási kép címe |
| `NEXT_PUBLIC_TAMOGATAS_EMAIL` | nem | az ügyfélszolgálat címe; nélküle az oldal „Hamarosan"-t mond |
| `ALLAPOT_KULCS` | nem | az `/api/allapot` diagnosztika kulcsa; nélküle a végpont nem létezik |
| `SITEMAP_HIRDETESEK` | nem | `1` esetén a hirdetések is a sitemapbe kerülnek — csak valódi adattal |

Részletek: `.env.local.example`.

### Miért nincs fájl alapú SQLite

Az első változat `better-sqlite3`-mal egy helyi `.db` fájlba írt. Szerver
nélküli futtatásban ez nem működik: a fájlrendszer csak olvasható, és minden
kérés új konténerben futhat — az adat vagy ki sem íródik, vagy azonnal elvész.
A `better-sqlite3` ráadásul natív modul, amit telepítéskor fordítani kell.

A Turso ugyanaz az SQLite-nyelvjárás, csak hálózaton — ezért a séma és minden
lekérdezés változatlan maradt. A kliens a tisztán JavaScript `/web` belépési
pontot használja, így natív modul sehol nincs a láncban.

## Nyelvek

Magyar (alapértelmezett, előtag nélkül), angol (`/en`), ukrán (`/uk`).

- **Automatikus nyelv:** előtag nélküli címre érkezve a middleware az ukrán
  oldalra irányít, ha a böngésző elsősorban ukránt kér, magyart pedig nem.
  Angolra nem vált magától (sok magyar gép csak `en-US`-t küld). A nyelvválasztó sütije (`readymatch_nyelv`) mindig erősebb;
  robotot és a Next belső kéréseit nem irányítja át.

- A szövegek a `lib/i18n/szotar/<nyelv>/` névtereiben vannak; **a magyar a
  forrás**, a másik kettő típusa belőle származik — kulcs nem maradhat ki.
- Belső hivatkozáshoz a `@/components/hivatkozas` `Link`-je kell, ne a
  `next/link`: az a `/`-rel kezdődő címet magától az aktuális nyelvre fordítja.
- A törzsadat (szakma, műszak…) **értéke** az adatbázisban magyar marad, csak a
  megjelenített címke fordul (`lib/i18n/cimkek.ts`).
- A hirdetések tartalma (pozíció, leírás) felhasználói tartalom — nem fordul.

## Biztonság

- A munkamenet-token `httpOnly` sütiben él, az adatbázisban csak a hash-e.
- Próbálkozás-korlátozás a belépésen, a regisztráción és a jelszókérésen
  (`lib/korlatozas.ts`), az adatbázisban számolva.
- Jelszóerősség-ellenőrzés a szerveren és élőben az űrlapon
  (`lib/jelszo-erosseg.ts`).
- Content Security Policy kérésenkénti nonce-szal, biztonsági fejlécek
  (`middleware.ts`, `next.config.ts`).
- A szerepkör-ellenőrzés mindig a szerveren történik (layoutok, műveletek).

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
Drizzle ORM + Turso (libSQL) · bcryptjs · Lucide

Az adatbázis az Ü1-ben Postgres + pgvector lesz (a szemantikus kereséshez
vektorindex kell); a séma ezért kerül minden SQLite-specifikus trükköt.

## Mi működik

- Regisztráció (jelölt / munkáltató), belépés, munkamenet, jelszó-visszaállítás
  — próbálkozás-korlátozással és élő jelszóerősség-jelzővel
- Háromnyelvű felület, nyelvválasztóval; SEO: sitemap `hreflang`-gel,
  robots, Open Graph, strukturált adat
- Jelölti profil: *mit dolgozol most* · *milyen munka érdekel* · *mik a feltételeid*
- Láthatóság-kapcsoló — a jelölt kiveheti magát a keresésekből
- Jelölti ajánlások determinisztikus pontozással és indoklással
- Munkáltatói keresés strukturált szűrőkkel és szabad szöveges keresővel
- Jelölt adatlap a munkáltatónak — **elérhetőség nélkül**
- Publikus munkalehetőség-oldal nagy szűrőpanellel (szakma, megye, bércsúszka,
  munkarend, szállás, azonnali kezdés) és rendezéssel

## Mi nem működik még

Megkeresés küldése · elérhetőség-feloldás és csomagok (fizetés) ·
személyiségtesztek · fióktörlés · értesítések · e-mail-küldés · mentett
keresés · AI profilépítő. Ezek külön ütemekben jönnek; a felületen
„Hamarosan" jelzi őket.

## Két megkötés, ami nem alku tárgya

1. **A rendszer rangsorol és indokol, de nem utasít el senkit.** A döntést ember
   hozza. Az EU AI Act a munkaerő-kiválasztásra használt rendszert nagy
   kockázatúnak minősíti, a GDPR 22. cikke pedig tiltja a kizárólag
   automatizált döntést.
2. **Minden pontszám mellé bizonyíték kell.** Soha ne álljon ott magában egy
   százalék.

## Dizájn

A `DESIGN.md` a felület szerződése: tokenek, tipográfia, komponensek,
mozgásszabályok. Kötelezően világos mód — a célközönség kültéren, napfényben
nézi a telefonját.
