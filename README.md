# Chufflet · Version 5.81

Vormals Vybsy. Die Web-App läuft auf Cloudflare unter chufflet.rudolf-stelzer.workers.dev.

[App öffnen](https://chufflet.rudolf-stelzer.workers.dev)

Chufflet ist eine deutschsprachige Web-App zum Üben von englischer Umgangssprache. Sie enthält 2.425 Lernkarten in 30 Kategorien, den Playground, persönliche Wiederholungen und Statistiken.

## Lokal starten

Im Projektordner mit Python 3 starten.

```sh
python3 -m http.server 8000 --directory dist
```

Danach [localhost öffnen](http://localhost:8000/). Beim Hosting muss der Inhalt von `dist` direkt im Stammverzeichnis der Website liegen. Für die Offline-Funktion ist HTTPS oder localhost erforderlich.

## Inhalte und Speicherung

- `dist/phrases.js`, `dist/objects.js`, `dist/vice.js` und `dist/indie.js` enthalten die Lernkarten. Die Karten-IDs verknüpfen die Inhalte mit gespeicherten Lernständen und Audioaufnahmen.
- `dist/playground.js` und `dist/app.js` steuern die Übungen.
- `dist/progress.js` und `dist/heartbeat.js` verwalten Lernfortschritt und Merklisten.
- `dist/fonts/` enthält die Schriften Inter und Instrument Serif (SIL Open Font License).
- `dist/audio/` enthält die Aussprache für die ersten 1.000 und die letzten 400 Karten und die FLITE-Lizenz. Für die übrigen Karten nutzt die App eine englische Systemstimme.
- Lernstände und Favoriten bleiben im lokalen Browserspeicher der jeweiligen Website. Sie sind nicht Teil dieses Repositorys.

## Tests mit Node.js

Die Tests laufen mit simuliertem Browserspeicher ohne weitere Pakete.

```sh
node tests/cards.cjs
node tests/games.cjs
node tests/stress.cjs
node tests/quality.cjs
node tests/offline.cjs
```

Die Tests prüfen Karten, Antwortoptionen, vollständige Runden und die Übernahme älterer Spielstände. Die Sprachausgabe und die Bedienung auf einem echten Gerät erfordern separate Tests.

## Versionen 5.2–5.10

Einzelheiten stehen in `CHANGELOG.md`.

- Erinnerung, Streak-Freeze, Level mit Slang-Titeln, Stufen pro Kategorie, Belohnungskarte, Spiel des Tages, Einstieg für neue Nutzer, Wischspiele Cap or No Cap? und Slang Swipe.
- Quiz: Antwort-Animation, Fortschritt pro Frage, Serienzähler mit Combo-Bonus (×1,5/×2/×3 XP), Option „Automatisch weiter“, schlanker Hard-Pass-Knopf.
- Rundenende mit Slang-Note, Ergebnis-Raster zum Teilen und „Noch eine Runde“.
- Startseite: gemeinsamer Balken für Daily Quest und Daily Drop, Bonus-Kategorien als schmale Leiste, nur noch ein Laufband.
- Neues Speicherfeld `bonusXp` (Combo-Bonus) und `autoNext`; ältere Lernstände werden unverändert übernommen.

## Version 5.1

- Maskottchen **Biker Bot** entfernt (`mascot-biker-bot.webp` gelöscht). Wer ihn gewählt hatte, bekommt Classic; gespeicherte Auswahl von Keep It Real und Bar Banter bleibt erhalten. Das Whimsy-Kategoriesymbol ist eine eigene Zeichnung und bleibt.

## Version 5.0

- Gesamtprüfung auf iPhone SE, 13 und Pro Max in allen 6 Looks, Hell und Night, mit automatischem Kontrast-Check. Behoben: unlesbare Texte im Night-Modus (Begrüßung, Loot-Kopf, Slang DNA, ausgewählte Knöpfe in Original + und Winter), Bindestriche mit Lücken durch globale Tabellenziffern, Begrüßung unter der Navigationsleiste auf kleinen iPhones, zu kleine Tippflächen in der Wörterliste, schwacher Kontrast der Streak-Flamme.

## Version 4.9

- iPhone-App: „Als Datei sichern“ (Backup) und „Als Bild speichern“ (Chufflet Unfiltered) öffnen das Teilen-Menü von iOS, weil die App keine Downloads kennt. Die Datei wird dafür kurz im Cache abgelegt (Plugins `@capacitor/filesystem` und `@capacitor/share`). In Safari bleibt der Download wie bisher.

## Version 4.3

- Maskottchen Vlog Queen und Lowkey Lit (gezeichnet) wieder entfernt. Stattdessen zwei Maskottchen direkt aus der London-Illustration, freigestellt und mit Sternen: **London Vlogger** (ganze Figur mit Vlog-Kamera und Peace-Zeichen) und **Lowkey Selfie** (Brustbild). Dateien `mascot-vlogger.webp`, `mascot-lowkey.webp`.

## Version 4.1

- Neues Maskottchen **Swag Santa** (Weihnachtsmann in roter Puffer-Jacke, Sonnenbrille, Kette und Sneakern, mit Geschenkesack), freigestellt, `mascot-santa.webp`.

## Version 4.0

- Neues Maskottchen **Royal Raccoon** (Waschbär im Morgenmantel mit Krönchen, Monokel, Teetasse und Stock), freigestellt, `mascot-raccoon.webp`.

## Version 3.9

- Drei neue Maskottchen aus der Illustration mit Roboter-Butler und Mops: **Butler Bot** (allein), **Lord Pug** (allein) und **Bot & Pug** (gemeinsam). Hintergrund freigestellt, als WebP (30–47 KB). Dateien `mascot-robot.webp`, `mascot-pug.webp`, `mascot-duo.webp`.

## Version 3.8

- Neuer Look **London** im Tube-Stil: Startkarte in TfL-Blau mit Roundel und Linienfarben (Central, Piccadilly, District, Circle, Metropolitan, Victoria), roter Button, gelbe Bahnsteigkante „MIND THE GAP“, durchfahrende Tube, Bereichstitel als blaue Stationsschilder mit Roundel, Sprungleiste mit Linienstreifen, Kacheln und Fortschrittsbalken in Linienfarben, Fliesen-Hintergrund, Melone und Mini-Roundel fürs Maskottchen.
- Easter entfernt (wer es gewählt hatte, landet bei Original).
- Fehler behoben: Seit 3.0 überschrieb die Hasen-Animation eine gleichnamige Sprung-Animation im Spiel.

## Version 3.7

- Typografie geprüft und vereinheitlicht: Grundschrift überall Inter (alte Arial- und Systemschrift-Angaben ersetzt), Überschriften Instrument Serif, im NY-Look bewusst Helvetica. Schriftstärken auf 400/500/600/700/800/900 reduziert (vorher 10 verschiedene), halbe Pixelgrößen gerundet. Kleinste Textgröße 11 px.

## Version 3.6

- Alle 1.025 Gesprächs-Beispiele durchgesehen (175 Frage-Antwort-Paare, 135 Fünfer-Gespräche). Die Gespräche zeigen jetzt bei jeder Karte die Zeile davor und die Karte selbst, also Frage → Antwort. Eine Zeile umformuliert („What if your film was already out?“).

## Version 3.5

- Inhaltsprüfung aller 2.500 Karten (automatisch plus 186 Karten gelesen). Vier Übersetzungen verbessert, zwei Kartenpaare mit gleicher Bedeutung unterscheidbar gemacht (clobber/garms, telly/box).

## Version 3.4

- Hunde-Maskottchen, Weihnachtsbild und großes App-Icon als WebP (zusammen 4,9 MB → 0,9 MB). Sie werden nicht mehr bei der Installation geladen, sondern erst bei Bedarf und dann für offline gespeichert (eigener Bild-Speicher im Service Worker).

## Version 3.3

- Gesamttest in allen 6 Looks, Hell und Night, 3 Breiten, alle Bildschirme und Spiele, alte Spielstände: keine Fehler. Flamingo bleibt beim Hereinlaufen im Antwortbild; Code-Reste von Halloween entfernt.

## Version 3.2

- Bonus-Kachel „Sneaky, sneaky“ dezenter: weiße Fläche wie die anderen Kacheln, nur gestrichelter Rand und Schrift in Rosa (Variante B).

## Version 3.1

- NY im U-Bahn-Look: Startkarte als schwarzes Stationsschild mit weißer Linie und Linien-Bullets (A, 4, N, 7, L, 1), gelber MetroCard-Button, Überschriften als Stationsschilder, weiße Fliesen als Hintergrund, Sprungleiste mit farbigen Linienpunkten, Fortschrittsbalken in der jeweiligen Linienfarbe, durchfahrende U-Bahn.
- Halloween entfernt (wer es gewählt hatte, landet bei Original).

## Version 3.0

- Drei neue Looks unter Optionen → Look → Motiv: **Winter** (Eisblau, Schneefall, verschneite Hügel, Mütze mit Bommel und Schal), **Easter** (Pastell, Blüten fallen, Wiese, Hasenohren, Ostereier, hoppelnder Hase), ~~Halloween~~ (in 3.1 entfernt).
- „NYC Subway“ heißt jetzt „NY“.

## Version 2.9

- Aufgeräumt: 30 alte Icons und Manifeste gelöscht (rund 6 MB), Design-Code von ungenutzten und doppelten Regeln befreit (geprüft mit 176 Bildschirmfotos vorher/nachher, keine sichtbare Änderung).
- Maskottchen Golden Hour und Dolce Vita entfernt.
- Miami-Vibes-Karten kommen im Quick Spin nur noch im Miami-Look vor (außer die Kategorie ist als Lieblingskategorie gewählt).
- Barrierefreiheit: Anhören-Knöpfe im Brain Check und in Heartbeat nennen ihren Satz für die Vorlesefunktion.
- Spürbares Tippen wie bei der iPhone-Tastatur (iOS 18 und Android), abschaltbar unter Optionen → Lernen → Spiel.

## Version 2.8

- Glitzer-Sterne um die Maskottchen Golden Hour und Dolce Vita entfernt.

## Version 2.7

- Hard Pass wieder als große lila Karte (Feinschliff aus 2.6 dafür zurückgenommen).

## Version 2.6

- Feinschliff: kein Fokusrahmen um Überschriften beim Seitenwechsel (Tastatur-Fokus bleibt), NEW-Sticker nur bei den 3 neuesten Kategorien, Playground- und Charts-Kachel in einheitlicher Fläche mit farbigem Icon, Hard Pass als schlanker Textknopf.
- Fehlerbehebung: In 2.5 fehlte eine Klammer im Stylesheet, dadurch waren die Hintergründe von Golden Hour und Dolce Vita aus.

## Version 2.5

- Charts: Auf- und Absteiger-Sticker entfernt, das Spotlight bleibt (Schalter „Charts-Spotlight“).

## Version 2.4

- Zwei neue Maskottchen nach Fotos, jeweils mit eigener Szene: **Golden Hour** (Herbstgarten, schwarzer Rollkragen, Button „Baby on board!“) und **Dolce Vita** (Steinmauer, Sonnenbrille, Peace-Zeichen, schwarzer Hund). Im Look Original passt sich der Hintergrund der Startkarte an (Herbst-Gold bzw. warmer Stein). Dateien `mascot-golden.svg`, `mascot-dolce.svg`.

## Version 2.3

- Charts-Show beim Öffnen: Ein Spotlight schwenkt über die Liste und bleibt auf Platz 1 stehen. Sticker „▲ +2“, „▼ 1“ und „NEW ENTRY“ zeigen, was sich seit dem letzten Besuch verändert hat. Abschaltbar unter Freche Animationen → Charts-Show.
- Looks Lo-Fi Chill und London Calling entfernt (wer sie gewählt hatte, landet bei Original). NYC Subway bleibt.

## Version 2.2

- Neue Looks unter Optionen → Look → Motiv: **Lo-Fi Chill** (Lavendel, Regen am Fenster, Mütze und Tee), **NYC Subway** (Taxi-Gelb, U-Bahn-Linienfarben an Kategorien und Sprungleiste, durchfahrende U-Bahn, NY-Cap), **London Calling** (Regenhimmel, roter Doppeldecker, Melone und Monokel).
- Miami: Neon-Logo, das beim Öffnen flackert; Sonnenbrille und Blumenkette fürs Maskottchen; Antwortton „Miami Synth“ und Synth-Jingle bei 10 in Folge; Flamingo bei richtigen Antworten; Farbverlauf nach Tageszeit (morgens, tagsüber, abends, spät); neue Kategorie „Miami Vibes“ (75 Karten Spanglish und 305-Slang), auf der Startseite nur im Miami-Look.
- Schalter „Maskottchen-Outfit im Look“ zum Abschalten der Accessoires. Neue Datei `miamivibes.js`; 2.500 Karten, 31 Kategorien.

## Version 2.1

- Freche Animationen (je einzeln abschaltbar unter Optionen → Look → Freche Animationen): Augenrollen nach verlorener Serie, Speed-Lines bei Antworten unter 2 s, ungeduldiges Maskottchen nach 20 s, Gummi-Maskottchen beim Herunterziehen, Mwah! bei Favoriten, Konfetti und Dab beim Tagesziel, Schlafmaske beim Night-Modus. Neue Datei `fx.js`.

## Version 2.0

- Bonus-Kachel „Sneaky, sneaky – N Bonus-Kategorien – Lass mich raus!“: Das gewählte Maskottchen lugt von unten herein. Zuklappen mit „Okay, versteck dich wieder“.

## Version 1.9

- Startseite: In jedem Bereich sind die ersten drei Kategorien sichtbar, ab der vierten lässt sich der Rest mit „+N mehr anzeigen“ ausklappen.

## Version 1.8

[Miami öffnen](https://chufflet.rudolf-stelzer.workers.dev/?look=miami)

- Unter Optionen → App kann der aktuelle Stand als Datei gesichert werden. Ein geprüfter Import legt vor dem Austausch eine lokale Wiederherstellungskopie an. Löschen der Browserdaten entfernt auch diese Kopie.
- Persönliche Empfehlungen setzen je Thema oder Tageszeit mindestens zehn Antworten voraus. Ab 80 Prozent zählt ein Thema als Stärke.
- Quick Spin trennt 5, 10 und 20 Fragen. Frühere Zeiten bleiben im Archiv.
- Das Grundpaket wird vor den optionalen Audiopaketen installiert. Ein Update lädt keine laufende Runde automatisch neu.

## Freigabe und Versionsabgleich

Vor jeder freigegebenen Veröffentlichung alle Tests ausführen, App-Version und version.json abgleichen und bei neuen Dateien die Cacheliste in sw.js prüfen. Den getesteten Stand zusammen mit README und Tests in GitHub sichern. Dieselben Dateien aus dist auf der bestehenden Site bereitstellen. Nach Veröffentlichung die Dateihashes der zwei Stände abgleichen und die Versionsanzeige der Live-App unter Optionen → App prüfen.

## Verlauf

- 1.7 · Lernverlauf, Top 9 und Loot. Historischer Zweig archive/v1.7.
- 1.6 · Navigation, Brain Check und Playground-Farben.
- 1.5 · Miami-Design.
