# Vorlage: Lern-Spiele-Website für eine Klasse

Diese Datei beschreibt das System, das für den E-Kurs Englisch 8 gebaut wurde (Repo `PhHirsch/english8`, Seite https://phhirsch.github.io/english8/). Sie ist die Arbeitsgrundlage, um dasselbe Prinzip für weitere Klassen aufzubauen. **Claude: Lies diese Datei vollständig, bevor du etwas baust.**

---

## 1. Grundprinzip

- **Eine Klasse = ein GitHub-Repository** (öffentlich, GitHub Pages auf `main` / root) **+ eine eigene Google-Tabelle mit Apps-Script** im Google-Konto `phhirsch7@gmail.com`.
- Die Spiele liegen als statische HTML-Seiten auf GitHub Pages. Nur der **Spielstand** (Logins, Münzen, Ergebnisse, Avatar) liegt in der Google-Tabelle.
- SuS loggen sich mit **Nummer + 4-stelliger PIN** ein (keine Namen, die Zuordnung Nummer → Name führt die Lehrkraft offline). Ohne Login kann man spielen, bekommt aber keine Münzen.
- Geteilte iPads (Ausleihgeräte): Login und Spielstände liegen in `sessionStorage`; Spiele fragen beim Öffnen „Continue as …? / I'm a new player“; automatische Abmeldung nach 90 Minuten.

## 2. Dateien im Repo

| Datei | Zweck |
|---|---|
| `index.html` | Startseite im Spiele-Lobby-Stil (siehe Abschnitt 8): Avatar auf Podest, Level/XP, Münzen, Abzeichen, ausgewähltes Spiel mit PLAY und Top 3, Hintergrund passt sich dem Spiel an, Spielreihen pro Unit, Navigation Play · Locker · Shop · Trophies |
| `covers.js` | Cover-Grafiken (SVG, gern animiert) für Grammatik-/Story-Spiele und die Tages-Challenge (`COVERS[spiel-id]`) |
| `game.js` | **Gemeinsames Modul (generiert, nicht von Hand bearbeiten!)**: Login/API, `E8.reportInto()`, Avatar-Zeichnung (`E8.avatarSVG`, `E8.myAvatar`), Shop-Katalog, Level |
| `shop.json` | **Generiert**: Shop-Katalog für das Google-Skript (nur Teile freigeschalteter Units) |
| `bosses.js` | SVG-Grafiken der Vokabel-Bosse (`BOSSART[kind]`) |
| `vocab-uX.js` | Vokabeldaten je Unit (Format siehe 6.) |
| `boss.html` | Vokabel-Bosskampf, `boss.html?id=<abschnitt-id>`; `?id=daily` = Tages-Challenge (automatisch, 10 Zufallswörter aus allen Units, gleich für alle an einem Tag) |
| weitere `*.html` | Grammatik-/Story-Spiele |
| `speicher/` | Quellen: `catalog.py` (Shop-Teile), `game_head.part` / `game_avatar.part` / `game_tail.part` (Teile von game.js), `Code.gs.tpl` → `Code.gs` (Apps-Script), `build.py`, `mock.js` (Test-Server) |

### Build
```
cd speicher
python3 catalog.py                      # erzeugt catalog.json
python3 build.py "<WEB-APP-URL>"        # erzeugt ../game.js, ../shop.json, Code.gs
```
- In `build.py` steht `ACTIVE_UNITS = [...]` → welche Unit-Shopteile sichtbar/kaufbar sind. Ausgabepfade in `build.py` ggf. auf das neue Repo anpassen.
- Nach Änderungen an `game.js` die Versionsnummer `game.js?v=N` in **allen** HTML-Dateien erhöhen (Cache der iPads).
- Achtung: `build.py` immer mit der **echten Web-App-URL** ausführen, bevor gepusht wird (zum Testen mit `http://localhost:8787/exec` und `node mock.js`).

## 3. Google-Tabelle + Apps-Script (pro Klasse eine eigene)

- Blätter: **Spieler** (Nr, PIN, Münzen, Gekauft, Avatar, Fehlversuche, Gesperrt bis, Letzter Login), **Ergebnisse** (Zeitpunkt, Nr, Spiel, Fehler, Sterne, Münzen +, Durchgang, Zeit (s), Aufgaben), **Übersicht** (automatisch: Level, XP, Münzen, zuletzt gespielt, Sterne pro Spiel).
- Das Skript (`speicher/Code.gs`, `@OnlyCurrentDoc`) lädt den Shop-Katalog per `UrlFetchApp` aus `<seite>/shop.json` → **neue Spiele/Shop-Teile brauchen kein neues Skript**. In `Code.gs.tpl` die Konstante `KATALOG_URL` auf die neue Seite anpassen!
- Aktionen: `login`, `result` (game, mistakes, secs, total), `buy`, `equip`, `scores` (Top 3 pro Spiel, ohne Login).
- Regeln: Sterne bei `total` > 0: Fehlerquote ≤ 10 % → 3, ≤ 25 % → 2, sonst 1 (ohne total: ≤2 Fehler → 3, ≤6 → 2). Münzen: erstes Mal 10 + 10×Sterne; Verbesserung 10 pro neuem Stern; Wiederholung 2 (max. 3×/Tag); `daily`: 5×Sterne, 1×/Tag. Level aus XP (= Summe aller verdienten Münzen): 0, 50, 120, 220, 350, 500, 700, 950, 1250, 1600, 2000, 2500. Sperre nach 5 falschen PINs für 5 Min.

### Neue Tabelle einrichten (Claude macht das im Browser der Claude-App)
1. Lehrkraft ist im eingebauten Browser mit `phhirsch7@gmail.com` angemeldet.
2. Neue Tabelle anlegen (`https://docs.google.com/spreadsheets/create`), Namen z. B. „<Klasse> Spielstand“.
3. Erweiterungen → Apps Script öffnet einen neuen Tab, den der Browser blockiert → stattdessen `https://script.google.com/home/my` öffnen und das Projekt anklicken (oder Lehrkraft klickt selbst).
4. Code einfügen per JavaScript im Editor: `const t = await fetch("<seite>/speicher/Code.gs?x="+Date.now()).then(r=>r.text()); const m = monaco.editor.getModels()[0]; m.pushEditOperations([], [{range: m.getFullModelRange(), text: t}], () => null);` → dann in den Editor klicken und `Strg+S`. (Screenshots im Editor können veraltet sein – Inhalt per JS prüfen.)
5. Funktion `einrichten` ausführen → **Lehrkraft** muss „Berechtigungen überprüfen“ klicken und zulassen (Popup darf Claude nicht öffnen). Im Protokoll muss „… Shop-Teile geladen.“ stehen.
6. Bereitstellen → Neue Bereitstellung → Web-App, Ausführen als: Ich, Zugriff: **Jeder** → Web-App-URL in `build.py`-Aufruf verwenden.
7. Spätere Skript-Änderungen: Code ersetzen, speichern, Bereitstellen → Bereitstellungen verwalten → Bearbeiten → Version „Neue Version“ → Bereitstellen (URL bleibt gleich).

## 4. GitHub
- Konto `PhHirsch`. Repo per `add_repo` (access: push) anhängen, klonen, committen mit `git -c user.name="PhHirsch" -c user.email="PhHirsch@users.noreply.github.com"`, pushen.
- GitHub Pages muss die Lehrkraft einmal selbst einschalten (Settings → Pages → Branch `main`, `/ (root)`); die API dafür ist gesperrt.
- QR-Code: mit Python (`reportlab.graphics.barcode.qrencoder` + PIL) erzeugen und mit `cv2.QRCodeDetector` prüfen.

## 5. Spiele bauen – Regeln & Stil (wichtig!)
- **Vor dem Bauen Optionen/Themen vorschlagen** und auf Auswahl warten.
- Jedes Spiel ist eine **neue, spannende Spielart** mit Geschichte (bisher: Detektivfall, Raumstation mit Sauerstoff, Zeitmaschine 1870/heute, Wettrennen Storm Chasers, Vokabel-Bosskampf). Story muss in sich logisch sein; nur wenn es passt, ans Buch angelehnt. Interessant & abwechslungsreich geht vor Buchnähe.
- **Selbstkorrigierend, man kommt nur weiter, wenn es richtig ist.** Falsche Aufgaben kommen später wieder. Gezielte Hinweise bei Fehlern (Englisch + kurze deutsche Hilfe).
- ca. **15 Minuten**, iPad-tauglich (große Buttons, Tippen statt Ziehen), Arbeitsanweisungen in der Zielsprache + kurze deutsche Hilfe, Regelkarte jederzeit aufrufbar.
- Neue Phänomene erst erklären/erschließen lassen, dann anwenden. Aufgabentypen mischen: Auswählen, Eintippen (Rechtschreibung!), Sätze bauen, Zuordnen, Fehler finden.
- Der **Avatar des Spielers** kommt in jedem Spiel vor (`E8.myAvatar()`).
- Technische Konventionen jedes Spiels:
  - `<script src="game.js?v=N"></script>` einbinden; Spielstand `S` in `sessionStorage` mit eigenem `KEY`; `S.nr = E8.getSession()?.nr`; wenn eingeloggte Nummer ≠ `S.nr` → neu starten; angefangenes Spiel → „Welcome back – Continue / I'm a new player“.
  - `S.start`, `S.end`, `S.mistakes`, `S.total` (Anzahl Aufgaben) setzen; am Ende `E8.reportInto("coinbox", "<spiel-id>", S, save)`.
  - Ende: Buttons „New player / play again“ und „← All exercises“; „← All exercises“ auch oben.
  - In `index.html` in `GRAMMAR` eintragen (`id`, `unit`, `file`, `topic`, `name`, `info` (1–2 spannende Sätze), `accent` (Hauptfarbe, steuert den Hintergrund), `color` (Karten-Verlauf), optional `isNew:true`). Mit `unit` erscheint es in der Reihe der Unit. Älteren Spielen `isNew` wieder entfernen.
  - **Für jedes neue Spiel ein Cover in `covers.js`** anlegen (SVG, viewBox 0 0 220 140, gern leicht animiert, passend zur Story).
- Vor dem Pushen mit Playwright (`/usr/bin/google-chrome`) + `mock.js` komplett durchspielen, auch mit Fehlern.

## 6. Vokabel-Bosse
`vocab-uX.js`:
```js
window.VOCAB = window.VOCAB || {};
VOCAB["u2"] = { unit: "Unit 2 · Titel", sections: [
  { id: "boss-u2-wayin", part: "Way in", title: "…", pages: "p. 193–194 (best known – to tear up)", boss: "tornado", bossName: "Tornado Twister",
    words: [["to report (on)", "berichten (über)"], …] } ] };
```
- Klammern im Englischen = optional beim Eintippen; `sb`/`sth` werden toleriert. (AE) o. ä. in die deutsche Bedeutung schreiben.
- Abschnitte mit > 30 Wörtern aufteilen. Boss-Arten in `bosses.js` (tornado, robot, ghost, bossy, slime, manager, locker) – neue Bosse dort ergänzen und in `index.html` eine Farbe in `BOSSCOL` setzen.
- Neue `vocab-uX.js` in `index.html` und `boss.html` einbinden.

## 7. Shop & Gamification
- Avatar im realistischen Porträt-Stil, frei kombinierbar (keine Junge/Mädchen-Auswahl). Kategorien: Face (skin, eyes, lashes, face paint), Hair, Clothes, Hats, Glasses, Jewellery, Extras (pets & gadgets, aura), Backgrounds.
- Preisstufen: Common < 100, Rare < 300, Epic < 700, Legendary ab 700 (oft animiert, mit Level-Sperre `lvl`). Saison-Teile über `months`, Unit-Teile über `unit` (sichtbar, sobald die Unit in `ACTIVE_UNITS` steht).
- **Freischalten neuer Units:** Wenn die Lehrkraft Spiele zu einer neuen Unit bestellt, diese Unit in `ACTIVE_UNITS` aufnehmen und neu bauen.
- Bewusst **nicht**: Zufallsboxen/Loot-Boxen, Bestenlisten mit Namen (nur Nummern), Bonus-Münzen durch die Lehrkraft, Kostüme von Religionsgemeinschaften o. Ä.
- Abzeichen (in `index.html`, `ACH`) und Top 3 pro Spiel (wenigste Fehler, dann schnellste Zeit).

## 8. Startseite (Lobby-Stil)
- Aussehen wie ein aktuelles Konsolen-/Mobile-Spiel, **nicht** wie ein Browser-Spiel: dunkler Hintergrund mit Lichtstrahlen, Schrift Anton (Überschriften) + Inter (Text) von Google Fonts.
- Oben links: Avatar groß im Kreis auf leuchtendem Podest, darunter „PLAYER #Nr“, Klassenname (`SITE.sub`) und Abzeichen. Ohne Login steht dort das Login-Feld.
- Kopfzeile: Level-Sechseck, XP-Leiste, Münzen, Sterne, Log out. Ohne Login: `SITE.title`.
- Rechts: das **ausgewählte Spiel** (Kicker, großer Titel, Beschreibung, Sterne, PLAY-Knopf, Top 3). Der **Hintergrund (Farbe `accent` + große Cover-Grafik) wechselt** weich zum ausgewählten Spiel. Erstes Antippen einer Karte wählt aus, zweites startet.
- Darunter Reihen (seitlich wischbar): „Today“ (Tages-Challenge), pro Unit „Grammar missions“ und „Vocabulary bosses“. Karten mit Cover, Sternen, Fortschrittsbalken, NEW-Schild.
- Unten fixe Navigation: PLAY · LOCKER (nur eigene Teile) · SHOP · TROPHIES (Abzeichen + alle Top-3-Listen).
- Für eine neue Klasse nur `SITE` (Titel/Untertitel), `<title>`, `GRAMMAR`, Vokabel-Dateien und Abzeichen anpassen – Aufbau und Optik bleiben gleich, damit alle Klassenseiten dasselbe Prinzip haben. Eine eigene Akzentfarbe pro Klasse ist erlaubt.

### Tutorial-Tour
`index.html` enthält eine geführte Tour (Array `TOUR`, 8 Schritte, Englisch + deutsche Hilfe). Sie startet **nicht automatisch**, sondern nur über den Button „❓ HOW IT WORKS“ (Gäste) bzw. „?“ (eingeloggt) oder per Link `…/#tour` (zum Vorführen am Beamer). Für eine neue Klasse nur die Texte anpassen; die Selektoren bleiben gleich.

### Eigene PIN
Die Lehrkraft vergibt eine Start-PIN (Spalte B im Blatt „Spieler“). Beim ersten Login muss jede:r eine eigene 4-stellige PIN wählen (zweimal eingeben; zu einfache PINs wie 1234, 1111 oder die eigene Nummer werden abgelehnt). Danach steht in Spalte I „Eigene PIN“ = „ja“, und die neue PIN steht in Spalte B – die Lehrkraft kann sie bei Bedarf nachschauen. Zurücksetzen: neue Start-PIN in Spalte B eintragen und „ja“ in Spalte I löschen. Später lässt sich die PIN über „🔑 Change PIN“ unter dem Avatar ändern. Server: Aktion `setpin`, Feld `mustSetPin` im State.
Login-Karten (Word, 8 pro A4-Seite, QR-Code + Felder für Nummer, Start-PIN, eigene PIN) lassen sich für jede Klasse mit eigener URL erzeugen.

## 9. Haus-Baukasten, Fehler-Kiste, Offline-Speicher

**Haus (home.html, house.js):** Jede:r baut ein Haus in Schrägansicht (2.5D-SVG). **Sterne** (Summe der besten Sterne pro Spiel, ohne Daily/Fehler-Kiste) bestimmen die Ausbaustufe: Zelt 0 · Hütte 5 · Häuschen 12 · Haus 20 · großes Haus 30 · Villa 45 · Anwesen 65 (`STAGES` in `speicher/house_items.py`). **Münzen** kaufen frei kombinierbare Teile: Untergrund, Wände (Material), Wandfarbe, Dach, Dachfarbe, Fenster, Tür, Dach-Extra, Zaun, Garten (4 Plätze, Platz 1–4 öffnen bei Hütte/Häuschen/großem Haus/Villa). Teile können `lvl`, `stars`, `months` (Saison) und `unit` (erst sichtbar, wenn die Unit in `ACTIVE_UNITS` steht) haben. `build.py` erzeugt `house.js` und den Abschnitt `house` in `shop.json`. Nachbarschaft: alle Häuser nur mit Nummer, nur anschauen (Aktion `houses`, ohne Login). Server: Spalte J „Haus“, Aktion `house`.

**Fehler-Kiste:** `boss.html?id=review`. Falsche Wörter aus Boss-Kämpfen (auch Daily) landen in Spalte K „Fehler-Kiste“ (max. 80), richtig beantwortete fliegen raus. Die Karte „The Mistake Monster“ erscheint im Regal „Today“ nur, wenn die Kiste nicht leer ist. Münzen: 3 × Sterne, 1x pro Tag. Zählt nicht für Sterne/Top 3.

**Offline-Speicher:** Scheitert das Senden eines Ergebnisses wegen fehlender Verbindung, speichert `game.js` es (ohne PIN) im localStorage und sendet es automatisch, sobald dieselbe Nummer wieder eingeloggt und online ist.

Für eine neue Klasse: `house_items.py` übernehmen und Unit-Teile anpassen, `home.html` und `house.js` kopieren (Texte bei Spanisch übersetzen), Nav-Button HOME in index.html.

## 10. Name und Logo: THE HIRSCH GAMES
Alle Kurs-Seiten heißen „The Hirsch Games“. Dateien: `logo.svg` (goldene Nadel mit Hirsch und Bleistift), `apple-touch-icon.png`. In `index.html`: Schrift Cinzel, `.brand`-Block in `topBar()` (groß für Gäste, klein für Eingeloggte, Text auf dem Handy ausgeblendet), Untertitel aus `SITE.sub`, Tab-Titel „The Hirsch Games · <Kurs>“, Favicon-Links in allen HTML-Dateien, erster Tour-Schritt „WELCOME TO THE HIRSCH GAMES!“ (auf Spanisch „¡BIENVENIDOS A THE HIRSCH GAMES!“). Login-Karten mit Logo.

## 11. Erweiterung Nov 2026 (aus efspa0 übernommen)
- **Server:** `state()` liefert `meta` (Kursmünzen), `perfect`, `streak`/`streakToday`/`streakBest`, `adv`; `result()` liefert `perfectNew`; Kauf-Sperre `adv` (Adventstürchen). shop.json: Avatar `[slot, price, lvl, months|0, adv]`, Haus 6. Element `adv`. Test-Daten: `SEED=1 node mock.js`.
- **engine.js:** Spielmotor (englisch) für neue Spiele – Aufgaben choice/type/order/error/sort, Merk-Box `memo`, Tipps, Combo/Konfetti, Entscheidungen `pick`, Hard mode `?mode=hard` (id + „-hard“, `noHard: true` zum Abschalten).
- **fx.js:** Combo + Konfetti für die älteren Spiele (hängt sich an `fb()`/`mistake()`), am Ende „Best combo“.
- **Seiten:** `final.html?u=N` (Endgegner, id `final-uN`, Unit 2: Big Bad Bison), `advent.html?d=N` (24 Türchen, id `adv-N`, Test auf localhost mit `?today=2026-12-05`), `series.html?ep=N` (Serie „Exchange Year“, id `tele-N`, freischalten über `const RELEASED`), `verbs.html` (Verb Blaster, id `verbs`), `album.html` + `cards.js` (Sammelkarten).
- **Lobby:** Streak-Flamme, 👑 Flawless, Kursziel „Our Skyline“ (METAS), Ansicht „Road Trip USA“ (ZONES), Boss-Karte am Ende des Unit-Regals, Album-Link, `const START` = aktuelles Spiel, `NOSTAR` für Spiele ohne Sterne-Anzeige.
- **Boss-Kämpfe:** Hard mode `boss.html?id=…&mode=hard` (alles eintippen, 15 s pro Wort).

- Satzbau-Aufgaben: Zurücksetzen-Button immer als `btn rs` („↺ Start again – Wörter zurück“, hellblau, gestrichelt, rechts), damit er nicht wie ein Wort-Chip aussieht.

- Neue Inhalte zeitgesteuert: `from: "JJJJ-MM-TT"` bei Vokabel-Abschnitten (vocab-uX.js) und GRAMMAR-Einträgen (index.html) → erscheint erst ab diesem Tag.

## 12. Neu seit 23.12.2026 (alle 5 Seiten)
- **Gestufte Hilfe** (Motor): Knopf „Help 1/3“ in jeder Aufgabe außer im Hard mode. 1 = Regel/Pista (gratis), 2 = halbe Lösung, 3 = Lösung (Aufgabe kommt später nochmal). Ab Stufe 2 beim ersten Spielen −1 Münze (höchstens 10), viele Hilfen senken die Sterne (4 Hilfen = 1 Fehler), Krone nur ohne. `noHelp: true` im Spiel schaltet sie ab.
- **Neue Aufgabentypen**: `fixtext` {text:"… {falsch|richtig|Erklärung} …"}, `gap` {w, s, a:[Index], none?}, `copy` {w, de}. Beispiele: gremlin.html / erratas.html und copy.html.
- **Profilkarte** card.html, Werte aus **skills.js**. Neues Spiel: id beim passenden Skill eintragen und unter GAMES Link + Name ergänzen.
- **Admin** lehrer.html: nur Nummern aus `LEHRER` in Code.gs (= 30). Übersicht, Profil mit Lernbericht, Stadtname, Zugänge (PIN zurücksetzen). Datenquelle: Blätter „Ergebnisse“ (Spalte J = Hilfen) und „Statistik“.
- **Namenswahl** für die Stadt: Start, Freigabe, Abstimmung und Gewinner in lehrer.html, Mitmachen in home.html#hood. Blatt „Stadtname“.
- **Kopftuch**: Frisur mit kind "scarf", 6 Farben, kostenlos.

## 13. Skins und Haus gleich halten (24.12.2026)
- Frisuren, Augenbrauen (Slot `brows`), Figur vor dem Haus (`house_head.part`, braucht `eq:` beim Aufruf von `H.svg`), Gartenplätze 5+6, Vogelscheuche und Gartenwege sind in allen fünf Repos gleich.
- Neue allgemeine Skins immer in alle `catalog.py` eintragen; nur Landeskunde-Teile sind kursspezifisch (EF/WP10: Spanien-Skins).
- Neue Skins und Hausteile brauchen keine neue Code.gs (der Server liest `shop.json`).
- Neue Gartenteile bekommen ein Symbol in `ICON` (`home.html`).


## 14. Spielhalle in 3D (seit 24.12.2026)

- Dateien, in allen fünf Kursen gleich: `arcade.html` (nur Texte und Vokabel-Einbindung verschieden), `arcade3d.js`, `three.min.js`. Je Kurs eigen: `arcade-data.js` (Verben und Fanfarben).
- Spiele: `arcade-snake`, `arcade-pong`, `arcade-tor`; Links `arcade.html?g=snake|pong|tor`.
- Verben ergänzen: Zeile in `arcade-data.js`. Spanisch `reg` = [Infinitiv, Deutsch], `irr` = [Infinitiv, sechs Formen, Deutsch]; Englisch `verbs` = [Grundform, simple past, past participle, Deutsch].
- Neue Unit: in `arcade.html` das `vocab-uX.js` genauso einbinden wie in `boss.html`. Die Unit erscheint dann von selbst in der Auswahl.
- Münzen und Sterne laufen über `E8.reportInto` wie bei allen Spielen. **Kein neuer Code.gs nötig**, der Server nimmt neue Spiel-IDs an.
- Nach Änderungen die `?v=`-Nummer in `arcade.html` erhöhen.

## 15. Spiele zuerst nur für die Lehrkraft (seit 31.12.2026)
- `frei.js`: Neue Spiel-ID mit `false` eintragen, dann sehen Lobby, Profilkarte, Album und Stadt sie nur bei Nr. 30. Freigabe für alle: auf `true` setzen und `frei.js?v=` in allen HTML-Dateien erhöhen.
- Bisher: `if-two` (what-if.html, „The What-If Machine“, if clauses II, Unit 3 Station 2).
