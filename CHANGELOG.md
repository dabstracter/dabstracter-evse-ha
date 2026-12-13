# Változásnapló

## 0.4.0 – P1 mérő (2026-12-13)

- **DABSTRACTER P1 mérő** felvétele, töltő nélkül is: *Integráció hozzáadása → DABSTRACTER → P1 mérő*, vagy a
  felfedezett mérő elfogadása (`_hwenergy._tcp`; a valódi HomeWizard dongle-t az integráció nem veszi fel, a
  `/api/diag` alapján különbözteti meg). Helyi HTTP (`/api/v1/data` 5 s-onként, `/api/status` 15 s-onként),
  jelszó csak akkor kell, ha a mérőn user jelszó van. Egyedi azonosító: `p1-<MAC>`, mint a portálon.
- **Érzékelők:** hálózati teljesítmény (negatív = betáplálás), fázisonkénti teljesítmény / áram / feszültség,
  frekvencia, vételezett / betáplált kWh (Energia panelhez), tarifa, gáz, napelem, ház, házi akku (W és %),
  teljesítménytényező, meddő teljesítmény, okosmérő-adat állapot, Wi-Fi. Csak az jön létre, amihez a mérő adatot
  küld (egyfázisú mérőnél nincs L2 / L3); ami később jelenik meg (pl. inverter), az akkor kerül fel.
- **P1 kártya** (`custom:dabstracter-p1-card`) a töltőkártyával egy fájlban: vételezés / betáplálás, napelem · ház ·
  akku, fázisok, összesítők, „utoljára frissítve”.
- A töltőkártya automatikus eszközválasztása csak töltőt választ (P1 mérőt nem); a `set_limit` / `set_plan`
  szolgáltatás eszköz megadása nélkül is a töltőt találja meg, ha mellette P1 mérő is van.
- Az integráció neve a Home Assistantban: **DABSTRACTER** (töltő és P1 mérő). A diagnosztikából a MAC-cím és a gépnév is ki van takarva.

## 0.3.4 – Egy kimaradt lekérdezés nem tesz elérhetetlenné (2026-12-11)

- **Hibatűrés:** ha a töltő egy-két lekérdezésre (5 s-onként) nem válaszol időben – például terhelt Wi-Fi-n elveszett
  csomag miatt –, az entitások az utolsó értéket mutatják tovább, és nem lesznek „nem elérhetők”. Csak a harmadik
  egymás utáni sikertelen lekérdezés (kb. 15–40 s kiesés) után válnak elérhetetlenné. Eddig egyetlen kimaradt válasz is
  5 másodpercre minden EVSE-entitást „nem elérhető”-re tett (naponta többször, a fail-safe érzékelőt is).
  A kártya „utoljára frissítve” ideje ilyenkor nem frissül, így látszik az adat kora.

## 0.3.3 – HACS-bírálat javításai (2026-12-05)

- **Saját HTTP-munkamenet:** az integráció bejegyzésenként (és a beállítás ellenőrzésekor) saját, süti-tár nélküli
  munkamenetet használ a Home Assistant közös munkamenete helyett, így a töltő bejelentkezési sütije nem kerül
  a közös süti-tárba. Eltávolításkor a munkamenet bezárul.
- **A kártya forrása a publikus repóban:** `card/` (TypeScript-forrás, `package.json`, lockfájl, build-beállítás).
  A *Card build* ellenőrzés a publikus repóban is minden pushnál újrafordítja a kártyát, és hibát jelez, ha a
  kiadott fájl eltér a forrástól. Leírás: README „Building the card”.

## 0.3.2 – Telepítési max. áram (2026-12-04)

- **Javítás:** az áram-állító (és a kártya csúszkája, −/+ gombja) felső határa a töltő **telepítési max. árama**
  (firmware 2.8.113+, Config → DLM → Telepítési max. áram), nem a beégetett 32 A. Régebbi firmware-en marad 32 A.
  A „Max. áram” entitás új attribútuma: `installation_max`.
- A „Töltési teljesítmény” szenzor `estimated` attribútuma megmutatja, hogy az érték mért (külső EVSE-mérő,
  firmware 2.8.111+) vagy becsült.

## 0.3.1 – Kompakt kártya (2026-11-20)

- A kártya alapból **kompakt nézetben** jelenik meg, a teljes nézet kb. negyedén: állapot és teljesítmény egy
  sorban, élő energiasín (honnan jön az áram, sáv %, limit, célidő), egyetlen START / STOP gomb az áram mellett,
  üzemmód. Minden más a „Részletek” alatt nyílik, a böngésző megjegyzi.
- A teljes nézet `view: full` beállítással érhető el (vizuális szerkesztő: Elrendezés), szorosabb térközökkel.
- Billentyűzetes fókusz minden gombon látható; a mozgás kikapcsol, ha a rendszer csökkentett mozgást kér.

## 0.3.0 – Limit és célidő entitásként, MQTT-figyelmeztetés, beállítható lekérdezés (2026-11-19)

- **Töltési limit entitásként:** „Töltési limit (akku %)” és „Töltési limit (kWh)” szám; 0 = nincs limit.
- **Célidős töltés entitásként:** energia (kWh) és „kész ekkorra” idő (megjegyzi), „Célidős töltés indítása” és
  „megszakítása” gomb. Így automatizmusból és a HA saját felületéről is állítható, szolgáltatáshívás nélkül.
- **Munkamenet időtartam** és **munkamenet költség** saját szenzorként (grafikon, statisztika).
- **Figyelmeztetés a Javítások alatt**, ha a töltő MQTT discovery-vel is fel van véve (duplikált entitások);
  magától eltűnik, ha az MQTT-s eszköz megszűnt.
- **Beállítható lekérdezési ütem** (integráció → Konfigurálás): élő értékek, állapot, energia-előzmények.
- **2.8.110-es firmware támogatása** (régebbivel is működik): a limithez és a célidőhöz elég a kijelző-token;
  a mai / havi kWh és a sáv adatai az 5 mp-es élő értékekkel jönnek, a nagy `/api/energy` ötször ritkábban kell;
  a MAC-cím az eszközhöz kerül.
- Régebbi firmware-en, csak tokennel, a limit / célidő érthető hibát ad („jelszó kell”).
- Fejlesztés: a privát repóban minden pushnál lefutnak a tesztek, és ellenőrzés figyeli, hogy a lefordított kártya
  egyezik-e a forrással.

## 0.2.4 – Kártyaverzió és Windows szinkron (2026-11-10)

- A kártya verziója 0.2.4, egyezik az integrációval. A közzétett csomag eddig 0.2.1-et írt ki.
- A public szinkron Windowsos, nem UTF-8 konzolon (például cp1250) a másolás után nem áll le, így a commit, a push és a release is lefut.

## 0.2.3 – Repository renamed to dabstracter-evse-ha (2026-11-10)

- Repository renamed to dabstracter-evse-ha ([`dabstracter/dabstracter-evse-ha`](https://github.com/dabstracter/dabstracter-evse-ha)). Documentation, issue tracker, README, and the charger card documentation URL follow the new name.

## 0.2.2 – Hassfest, kategória, repó (2026-11-10)

- `manifest.json` kulcsok sorrendje a hassfest szabály szerint: `domain`, `name`, majd ábécérend.
- HACS kategória: `energy.ev_charging`.
- GitHub Actions: `actions/checkout@v7`.
- A repó új neve [`dabstracter/dabstracter-evse-ha`](https://github.com/dabstracter/dabstracter-evse-ha); a documentation és az issue tracker URL-ek erre mutatnak.

## 0.2.1 – HACS-közzététel előkészítése (2026-11-10)

- Public HACS-repó: [`dabstracter-evse-ha`](https://github.com/dabstracter/dabstracter-evse-ha) (angol README + magyar `README.hu.md`).
- `manifest.json`: `codeowners`, documentation / issue_tracker a public repóra mutat.
- GitHub Actions: HACS validation + hassfest a public csomagon.

## 0.2.0 – Kártya: limit, célidő, diagram, statisztika (2026-11-09)

- Energiafolyam: keskeny szeletnél nincs többé üres keret; közepes szeletnél az érték a sávban látszik;
  a nagyon kicsi értékek is látható csíkot kapnak.
- Új **diagram nézet** az energiafolyamhoz, a portállal és a töltő webes felületével azonos kereszt-elrendezésben
  (PV fent, hálózat balra, akku lent töltöttség-jelzővel, ház összesen jobbra, alatta az autó; önellátás %,
  a pontok sebessége a teljesítménnyel nő). Sáv / diagram kapcsoló, a böngésző megjegyzi.
- **Töltési limit** és **célidős töltés** gyorsgombokkal a kártyán (a `set_limit` / `set_plan` szolgáltatással).
- A fő kijelzőn a töltés ideje és költsége is látszik.
- Áram csúszkával is állítható a −/+ mellett.
- Mai / havi / összes kWh csempék.
- Lábléc: „Frissítve x mp-e”, kapcsolatvesztésnél piros figyelmeztetés (új `dabstracter/status` websocket-parancs).
- Javítás: HA 2026.10-ben a `device_id`-vel hívott szolgáltatás hibát adott (elavult `device.config_entries`).
- Javítás: a kártya regisztrálása nem hasal el, ha a `frontend` nincs betöltve.

## 0.1.0 – Első kiadás (2026-11-08)

- Home Assistant integráció a töltő helyi HTTP API-jához (nincs MQTT, nincs felhő).
- Beállítás: gépnév / IP + kijelző-token és / vagy user / admin jelszó; zeroconf felismerés
  (`devse*`, `dabstracter*`, `_dabstracter._tcp`); újra-bejelentkezés és utólagos átállítás.
- 28 entitás: teljesítmény, áram, EV állapot, munkamenet / összes / mai / havi kWh, ár, kedvezményes sáv,
  PV / hálózat / ház / házi akku, töltés, autó csatlakoztatva, limit / célidő aktív, fail-safe, üzemmód,
  max. áram, Start / Stop / CP-ébresztés.
- Szolgáltatások: `dabstracter.set_limit`, `dabstracter.set_plan`.
- Diagnosztika kitakart titkokkal, magyar és angol fordítás.
- `dabstracter-charger-card` Lovelace kártya vizuális szerkesztővel; az integráció automatikusan betölti.
- DABSTRACTER ikon és logó az integráció oldalán (`brand/` mappa).
