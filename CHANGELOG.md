# Vybsy – Änderungsprotokoll

Jede Änderung an der App wird hier eingetragen, die neueste steht oben.
Arbeitsweise: Bearbeitet wird immer nur an einer Stelle (derzeit Claude). Jede Änderung wird sofort auf GitHub (Zweig `main`) gespeichert, Vercel veröffentlicht sie automatisch auf https://vybsy.vercel.app. Die Versionsnummer steht in der App unter Optionen → App.

## 16.12.2026
- **5.1** – Maskottchen Biker Bot gelöscht. Wer ihn gewählt hatte, bekommt Classic; Keep It Real und Bar Banter bleiben richtig ausgewählt.
- **5.0** – Fehler- und Designprüfung (iPhone SE/13/Pro Max, 6 Looks, Hell/Night): Night-Texte in Begrüßung, Loot, Slang DNA und bei ausgewählten Knöpfen in Original +/Winter lesbar; Bindestriche ohne Lücken; Begrüßung über der Navigationsleiste; größere Tippflächen in der Wörterliste; Streak-Flamme kontrastreicher.
- **4.9** – iPhone-App: Backup-Datei und Rückblick-Bild werden über das Teilen-Menü gesichert (Dateien, iCloud Drive, Nachrichten). In Safari bleibt der Download.
- **4.8** – Neue Kategorie **Whimsy** („Schräg & verspielt“, 75 Karten, eigenes Biker-Bot-Symbol) steht mit NEW-Sticker vorne in „What’s Poppin’?“; Beige Flag Bingo rutscht dort in die Bonus-Kachel. Drei neue Maskottchen aus der hochgeladenen Bar-Illustration freigestellt: **Biker Bot**, **Keep It Real** und **Bar Banter** (eigene Gruppe in der Maskottchen-Auswahl). **GTA 6 · Vice Vibes** ist jetzt eine normale, halb breite Kachel statt über die ganze Breite. Code-Prüfung (5 Tests, Syntax, Klammern, 36 Durchläufe über alle 6 Looks × Hell/Night × 360/390/430 px) – gefunden und behoben: Die Maskottchen-Auswahl stürzte ab, sobald eine zehnte Gruppe dazukam; die Sprungleiste verdeckte nach dem Antippen die Bereichsüberschrift; unter „Über Vybsy“ stand fest „2.425 Lernkarten“ (richtig waren 2.500, jetzt automatisch gezählt: 2.575) und noch „ChatGPT Sites“ statt Vercel; ungenutzte Variable entfernt.
- **4.7** – Original + ersetzt NY mit Winterfarben ohne Schnee und „Back on Track“. Maskottchen mit Großansicht und Variantenwahl. Christmas ohne angelehnten Santa.
- **4.6** – London in Rot und Weiß mit Gardist und Bierglas ohne fahrende U-Bahn. Royal Raccoon bei Loot. Maskottchen mit ausklappbaren Varianten und Wackeln nach vier Sekunden.
- **4.5** – Daily Quest und Trophäe zeigen den Namen vor dem Zähler in derselben Schrift.
- **4.4** – Human Error, Cozy Error und by AI als transparente Duos für die Startseite. Tagesziel heißt jetzt Daily Quest.
- 17:10 – **4.3:** Vlog Queen und Lowkey Lit gelöscht. Neu aus dem Original freigestellt, mit Sternen: London Vlogger (ganze Figur) und Lowkey Selfie (Brustbild).
- 16:50 – **4.2:** Zwei neue, abstrakt gezeichnete Maskottchen mit Sternen: Vlog Queen und Lowkey Lit (nach der hochgeladenen London-Illustration).
- 16:30 – **4.1:** Neues Maskottchen Swag Santa (aus der hochgeladenen Illustration freigestellt). Große Figuren (Swag Santa, Butler Bot, Lord Pug) werden größer dargestellt und sitzen unter der Sprechblase; im Christmas-Look werden diese Figuren nicht mehr durch das Weihnachtsmann-Gesicht ersetzt.
- 16:25 – **4.0:** Neues Maskottchen Royal Raccoon (aus der hochgeladenen Illustration freigestellt).
- 16:15 – **3.9:** Neue Maskottchen Butler Bot, Lord Pug und Bot & Pug (aus der hochgeladenen Illustration freigestellt). In allen Looks und in Night geprüft; Look-Accessoires wie Hut oder Mütze werden bei diesen Figuren nicht darübergelegt.
- 16:00 – **3.8:** Easter gelöscht, neuer Look London mit Schwerpunkt U-Bahn (Tube): TfL-Blau, Roundel, Linienfarben, „MIND THE GAP“-Bahnsteigkante, Tube-Zug, Stationsschilder, Fliesen. Gefundener Fehler behoben: Die Hasen-Animation aus 3.0 hatte denselben Namen wie eine bestehende Sprung-Animation im Spiel und hat sie überschrieben.
- 15:40 – **3.7:** Schriften geprüft auf allen Bildschirmen (rund 8.900 Textstellen). Schriftarten: nur Inter und Instrument Serif (NY: Helvetica). Behoben: 7 alte Arial-/Systemschrift-Angaben auf Inter umgestellt, 10 halbe Pixelgrößen gerundet, Schriftstärken 450/550/650/750 auf 400/600/600/700 vereinheitlicht (26 Stellen). Kleinste Schrift 11 px, keine Texte darunter.
- 15:20 – **3.6:** Alle 1.025 Gesprächs-Beispiele gelesen. Die 175 Frage-Antwort-Paare passen. Bei den 675 Karten aus den 135 Fünfer-Gesprächen zeigte das Beispiel bisher die Karte und die nächste Zeile, wodurch manche Antworten ohne Frage dastanden. Jetzt: Zeile davor — Karte (z. B. „Do you remember video shops? — We went every Friday.“). „What if a film was unavailable?“ → „What if your film was already out?“ / „Und wenn dein Film schon verliehen war?“.
- 15:05 – **3.5:** Inhaltsprüfung: „Mind the gap, then.“ → „Dann pass auf die Lücke auf.“; „At a late-night diner.“ → „In einem Imbiss, der nachts offen hat.“; „It's pushing it a bit.“ → „Das ist schon etwas knapp.“; „Even the rental cars.“ → „Sogar die Mietwagen.“; clobber → „Klamotten, Kram (UK, älter)“, garms → „Klamotten (UK, Jugendsprache)“, box → „Glotze (UK)“.
- 14:55 – **3.4:** Große Bilder als WebP: Hunde-Maskottchen 1,4 MB → 0,27 MB, Outfits 1,6 MB → 0,30 MB, Weihnachtsbild 1,3 MB → 0,29 MB, App-Icon groß 0,76 MB → 0,03 MB. Installation lädt sie nicht mehr vorab, sie kommen erst bei Bedarf und bleiben dann offline verfügbar.
- 14:45 – Sicherungskopie von Version 3.3 als Zweig `archive/v3.3` auf GitHub angelegt. Der alte Zweig `archive/v1.7` soll weg; Löschen ist von Claude aus gesperrt und muss auf GitHub unter Branches erledigt werden.
- 14:40 – **3.3:** Gesamttest: 5 automatische Tests, Syntax, Klammern, Offline-Dateiliste, alle 6 Looks in Hell/Night und 360/390/430 px, 38 Bildschirme und Spiele pro Durchlauf, Übernahme alter Spielstände (5 Fälle). Gefunden und behoben: Flamingo konnte beim Hereinlaufen kurz über das Antwortbild hinausragen; Halloween-Reste im Code entfernt. Sonst keine Fehler.
- 14:20 – **3.2:** Bonus-Kachel dezenter (Variante B aus vier Vorschlägen): weiß mit rosa gestricheltem Rand, rosa Schrift; in Night dunkle Fläche.
- 14:10 – **3.1:** Halloween gelöscht. NY mit mehr U-Bahn-Vibe: schwarze Stationsschilder (Startkarte, Bereichstitel, Sprungleiste), Linien-Bullets in Originalfarben, gelber MetroCard-Button, Fliesen-Hintergrund, Fortschrittsbalken in Linienfarben.
- 13:55 – **3.0:** Neue Looks Winter (Schneefall, Mütze und Schal), Easter (Hasenohren, Eier, hoppelnder Hase, Blüten) und Halloween (eigene Idee: Hexenhut, Kürbis, schwebender Geist, Vollmond). „NYC Subway“ heißt jetzt „NY“. Schneefall-Code so umgebaut, dass Christmas und Winter ihn teilen.
- 13:40 – **2.9:** Aufräumen (30 alte Dateien, ~6 MB weg), Design-Code entschlackt (ungenutzte und doppelte Regeln entfernt, mit 176 Vergleichsbildern geprüft: 0 Unterschiede), Golden Hour und Dolce Vita entfernt (wer sie gewählt hatte, bekommt wieder Classic), Miami-Vibes-Karten im Quick Spin nur im Miami-Look, Anhören-Knöpfe mit Satz für VoiceOver, spürbares Tippen wie bei der iPhone-Tastatur (Schalter „Spürbares Tippen“).
- 13:15 – **2.8:** Glitzer-Sterne um Golden Hour und Dolce Vita entfernt (Maskottchen-Dateien mit neuer Versionsnummer, damit das iPhone die neue Fassung lädt).
- 13:05 – **2.7:** Feinschliff 1–3 bleiben, Hard Pass wieder als große lila Karte mit Joker-Hinweis.
- 13:00 – **2.6:** Feinschliff 1, 2, 4, 8: kein lila Rahmen um Überschriften, NEW nur noch bei den 3 neuesten Kategorien, Playground und Charts als einheitliche weiße Kacheln mit farbigem Icon, Hard Pass als schlanker Knopf unter den Antworten. **Fehler behoben:** In 2.5 fehlte eine schließende Klammer im Stylesheet, dadurch waren die Maskottchen-Hintergründe (Golden Hour, Dolce Vita) ausgeschaltet. Klammer-Prüfung jetzt fester Teil der Kontrolle.
- 12:45 – **2.5:** Charts-Sticker („▲ +N“, „▼ N“, „NEW ENTRY“) verworfen. Das Spotlight bleibt, Schalter heißt jetzt „Charts-Spotlight“.
- 12:40 – **2.4:** Zwei Foto-Maskottchen „Golden Hour“ und „Dolce Vita“ (mit Einverständnis der beiden) in der Maskottchen-Auswahl. Passender Hintergrund der Startkarte im Look Original (Herbst-Gold bzw. Steinmauer-Beige), auch im Night-Modus.
- 12:20 – **2.3:** Charts-Show: Spotlight schwenkt beim Öffnen über die Rangliste und bleibt auf Platz 1; Sticker „▲ +N“, „▼ N“ und „NEW ENTRY“ für Veränderungen seit dem letzten Besuch (Schalter „Charts-Show“ unter Freche Animationen). Looks Lo-Fi Chill und London Calling entfernt, NYC Subway bleibt; gespeicherte Auswahl wird automatisch umgestellt.
- 12:05 – **2.2:** Drei neue Looks (Optionen → Look → Motiv): Lo-Fi Chill (Lavendel, Regen am Fenster, Mütze und dampfender Tee), NYC Subway (Taxi-Gelb, Karo-Streifen, U-Bahn-Linienfarben an Kategorien und Sprungleiste, durchfahrende U-Bahn, NY-Cap), London Calling (Regenhimmel und Regen, roter Doppeldecker, Melone und Monokel). Miami: Neon-Logo flackert beim Öffnen und leuchtet im Night-Modus, Sonnenbrille und Blumenkette fürs Maskottchen, Antwortton „Miami Synth“ und Synth-Jingle bei 10 in Folge, Flamingo bei richtigen Antworten, Farbverlauf nach Tageszeit, neue Kategorie „Miami Vibes“ (75 Karten, auf der Startseite nur im Miami-Look). Schalter „Maskottchen-Outfit im Look“. Motiv-Auswahl jetzt zweizeilig. 2.500 Karten, 31 Kategorien. Tests angepasst.
- 11:35 – 2.1 Korrektur: Augenrollen, Speed-Lines und Mwah! verschwanden sofort wieder, weil das Scrollen nach einer Antwort sie gelöscht hat. Behoben; Demo-Video aller Animationen aufgenommen.
- 11:25 – **2.1:** Sieben freche Animationen, jede einzeln ein- und ausschaltbar unter Optionen → Look → „Freche Animationen“: Augenrollen („Seriously, mate?“ nach verlorener Serie ab 3), Speed-Lines („Too fast, bruv!“ unter 2 Sekunden), ungeduldiges Maskottchen auf der Startseite nach 20 Sekunden („Wir warten, mate …“), Gummi-Maskottchen beim Herunterziehen („Boing!“), „Mwah!“ beim Favorisieren, Konfetti und Dab beim Tagesziel, Schlafmaske („Night, mate.“) beim Wechsel in den Night-Modus. Bei „Bewegung reduzieren“ am Gerät bleiben alle aus. Neue Datei fx.js.
- 11:10 – **2.0:** Bonus-Kachel neu gestaltet (Vorschlag C, Text 4): „Sneaky, sneaky – 5 Bonus-Kategorien – Lass mich raus!“ in Rosa, das gewählte Maskottchen lugt von unten herein und schaut hin und her. Zuklappen mit „Okay, versteck dich wieder“. Bei nur einer Kategorie heißt es „1 Bonus-Kategorie“. In Hell, Night und Miami geprüft.
- 11:05 – **1.9:** Startseite übersichtlicher. In jedem Bereich sind die ersten drei Kategorien sichtbar, ab der vierten gibt es eine Kachel „+N mehr anzeigen“ zum Ausklappen („Weniger anzeigen“ klappt wieder zu). In Hell, Night und am Tablet geprüft.
- **Ab jetzt:** Weiterarbeit in Claude auf dem Stand von heute 09:06 Uhr. Jede Änderung wird gespeichert und hier eingetragen.
- 09:06 Uhr (hochgeladen aus ChatGPT): 2.425 Karten, 30 Kategorien, Hard Pass, Charts, Loot und neue Designs. Die Versionsnummer in der App steht noch auf 1.8.

## 15.12.2026
- 22:24 – Charts: Deine Ranglisten auf Home, in Loot und im Bereichstitel
- 22:22 – Best of: neuer Name und einheitliches NEW-Grün für die Bestenlisten
- 22:19 – Bei falscher Antwort unter der Animation nur die Lösung zeigen
- 22:16 – Playground beginnt mit Daily Five, Slang of the Day entfernt
- 22:15 – Kategorien direkt starten, Trainingsmodus speichern und während der Runde wechseln
- 22:08 – Kompakte Tageskarte in Mint, Miami-Grafik optional
- 22:05 – 1.8: Sprechblase „You got this.“ / „Du packst das.“
- 22:01 – 1.8 Quality Edition: sichere Backups, Offline-Updates, Lernstatistik, Loot, Ranglisten, mobile Ansicht
- 21:52 – 1.7: veröffentlichter Stand mit Miami, Loot und Brain Check (Sicherung im Zweig `archive/v1.7`)
- 21:10 – 1.5: Miami-Look; Fehler behoben (Schwarzer Humor als Standard, „Rekord 1 Tag“, Fresh Blood „neu“ statt „fällig“, Hinweis wenn Teilen nicht geht)
- 20:58 – 1.4: kompakte Kacheln für Playground und Top 9, Maskottchen No Cap, Slay, Gold Tooth, Night-Fix der Kategorie-Leiste
- 20:39 – 1.3: neue Startseite, Maskottchen-Auswahl, Sprechblase statt „BET.“-Sticker, weißer Schneefall, Design- und Qualitätskontrolle
- 20:07 – 1.2: neuer Playground mit Kacheln, Arcade-Challenges, Match Up und Scenes
- 20:03 – 1.1: Tagesziel, Rundenlänge, Schwierigkeit, Lieblingskategorien, Backup, Über Vybsy
- 19:37 – Einheitliche Schriften Inter und Instrument Serif, lokal eingebunden
- 19:35 – Begrüßung je nach Tageszeit
- 19:32 – Alte Icons, Manifeste und frühere Vorschau entfernt
- 19:30 – Schwerere Antwortoptionen, farbige Kategorie-Icons, Fortschrittsbalken auf Kacheln
- 19:20 – Ausgangsstand aus ChatGPT: 2.025 Lernkarten, Audio, Playground, Tests
