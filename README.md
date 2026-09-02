# Munkaerőpiac

Kétirányú munkaerő-közvetítő webalkalmazás kékgalléros szakmunkásokra, magyar
piacra. **Fejlesztés alatt — Ü0 alapváz.**

## Mi ez

Nem állásportál, ahol pályázni kell, és nem is egyirányú rendszer, ahol a
jelölt passzívan vár. **Mindkét oldal szűr:**

| Irány | Mi történik |
| --- | --- |
| **Jelölti szűrő** | A jelölt megadja, milyen munkakörök érdeklik, mennyit utazna, kell-e szállás, vállal-e műszakot, mennyi a bérküszöbe — és ebből kap ajánlásokat, indoklással. |
| **Munkáltatói szűrő** | A munkáltató megadja, kit keres, hova, mennyiért — ebből szűrjük a jelölteket. |
| **Belső szűrő** | „300-ból 10" — a rendszer kezelhető méretre szűkít. |

Önéletrajz nincs a termékben: strukturált profil van helyette.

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

### Miért nincs fájl alapú SQLite

Az első változat `better-sqlite3`-mal egy helyi `.db` fájlba írt. Szerver
nélküli futtatásban ez nem működik: a fájlrendszer csak olvasható, és minden
kérés új konténerben futhat — az adat vagy ki sem íródik, vagy azonnal elvész.
A `better-sqlite3` ráadásul natív modul, amit telepítéskor fordítani kell.

A Turso ugyanaz az SQLite-nyelvjárás, csak hálózaton — ezért a séma és minden
lekérdezés változatlan maradt. A kliens a tisztán JavaScript `/web` belépési
pontot használja, így natív modul sehol nincs a láncban.

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
Drizzle ORM + Turso (libSQL) · bcryptjs · Lucide

Az adatbázis az Ü1-ben Postgres + pgvector lesz (a szemantikus kereséshez
vektorindex kell); a séma ezért kerül minden SQLite-specifikus trükköt.

## Mi működik

- Regisztráció (jelölt / munkáltató), belépés, munkamenet, jelszó-visszaállítás
- Jelölti profil: *mit dolgozol most* · *milyen munka érdekel* · *mik a feltételeid*
- Láthatóság-kapcsoló — a jelölt kiveheti magát a keresésekből
- Jelölti ajánlások determinisztikus pontozással és indoklással
- Munkáltatói keresés strukturált szűrőkkel és szabad szöveges keresővel
- Jelölt adatlap a munkáltatónak — **elérhetőség nélkül**
- Publikus munkalehetőség-oldal nagy szűrőpanellel (szakma, megye, bércsúszka,
  munkarend, szállás, azonnali kezdés) és rendezéssel

## Mi nem működik még

Ajánlatküldés · mentett keresés · AI profilépítő · fizetés · e-mail-küldés ·
deploy. Ezek külön ütemekben jönnek.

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
