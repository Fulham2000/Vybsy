# Chufflet – App-Store-Prüfung (Stand 5.83, 18.12.2026)

## Umgesetzt in 5.84
- 4.1 Fotos-Begründung, 4.7 Verschlüsselung, 2.1 arm64, 4.4 Entwicklungssprache de (Info.plist)
- 4.2 Privacy Manifest `ios/App/App/PrivacyInfo.xcprivacy`, im Xcode-Projekt als Ressource eingetragen
- 2.3 `MARKETING_VERSION = 5.84`
- 3.1 Vice Vibes ohne GTA 6 / Vice City, 3.2 Untertitel „UK Indie · Gigs & Bands“
- 1.1 und 2.2 bewusst **nicht** geändert: AppDelegate, SceneDelegate und Info.plist entsprechen exakt Capacitors offizieller Vorlage (`@capacitor/cli` 8.7.1, ios-spm-template). Abweichen erst nach Test auf dem Mac.

## Noch offen
- 4.6 Datenschutz-/Support-URL und Impressum (Angaben von dir nötig) – **Blocker für die Einreichung**
- Auf dem Mac: `npm ci`, `npm run ios:sync`, Archiv bauen, „Generate Privacy Report“ prüfen, „Bild sichern“ im Teilen-Menü testen
- Querformat, Altersfreigabe, Review-Notiz, Teilen-Link, KI-Bilder, Lizenzhinweis Plugins, Bad Santa, tote Funktionen, CSS

Geprüft: iOS-Projekt (`ios/App`), Capacitor-Konfiguration und Plugins, Web-Oberfläche in `dist`, Texte, Assets, Lizenzen.
Nicht prüfbar ohne Mac: Xcode-Build, der „Privacy Report“ des Archivs, das Verhalten auf einem echten Gerät.
Einschätzungen zu Marken- und Urheberrecht sind fachlich, keine Rechtsberatung.

Prioritäten: **Hoch** = wahrscheinlicher Blocker oder Absturz im Review · **Mittel** = sollte vor dem Release erledigt sein · **Niedrig** = Aufräumen.

---

## 1. Doppeleinträge (Redundanzen)

### 1.1 Startgerüst lädt die Oberfläche doppelt
- **Stelle:** `ios/App/App/Info.plist` (`UIMainStoryboardFile`, `UISceneStoryboardFile` = Main) + `ios/App/App/SceneDelegate.swift` `scene(_:willConnectTo:)` + `AppDelegate.swift` `application(_:configurationForConnecting:)`
- **Problem:** Das Storyboard `Main` erzeugt bereits einen `CAPBridgeViewController`. Der SceneDelegate baut danach ein zweites Fenster mit einem zweiten `CAPBridgeViewController`. Beim Start entstehen so kurz zwei WebViews, und die Plugins werden zweimal geladen. Zusätzlich wird die Szenen-Konfiguration doppelt festgelegt, einmal in der Info.plist und einmal im AppDelegate.
- **Empfehlung:** Nur einen Weg behalten. Am einfachsten bleibt der SceneDelegate, und die Storyboard-Schlüssel kommen aus der Info.plist:
  ```xml
  <!-- entfernen -->
  <key>UIMainStoryboardFile</key><string>Main</string>
  <!-- in UISceneConfigurations entfernen -->
  <key>UISceneStoryboardFile</key><string>Main</string>
  ```
  Ebenso `application(_:configurationForConnecting:)` im AppDelegate entfernen, weil die Info.plist das schon festlegt. Danach auf dem Mac prüfen: Die App startet, Teilen und Erinnerungen funktionieren.
- **Priorität:** Mittel

### 1.2 Generierte Capacitor-Konfiguration mit altem Namen
- **Stelle:** `ios/App/App/capacitor.config.json` (`appId: com.vybsy.app`, `appName: Vybsy`)
- **Problem:** Die Datei stammt noch aus der Vybsy-Zeit. Sie ist zwar in `.gitignore` und wird durch `npm run ios:sync` aus `capacitor.config.json` (com.chufflet.app) neu geschrieben. Ein Build ohne Sync würde aber die alte ID mitnehmen.
- **Empfehlung:** Vor jedem Build `npm ci && npm run ios:sync` ausführen, wie es in AGENTS.md steht. Danach kontrollieren, dass dort `com.chufflet.app` steht.
- **Priorität:** Niedrig

### 1.3 Mehrfach definierte CSS-Regeln
- **Stelle:** `dist/style.css`: 125 Selektoren stehen mehrfach auf oberster Ebene, z. B. `body` 6×, `#points` 5×, `.logo` 3× und `.quiz .result` 3×.
- **Problem:** Das sind Überschreibungen aus vielen Versionen. Sie funktionieren, sind aber schwer zu pflegen.
- **Empfehlung:** Regeln je Selektor zusammenführen und das Ergebnis pixelgleich prüfen (wie in 5.74 mit `tests/ui.cjs`). Für das Review ist das nicht relevant.
- **Priorität:** Niedrig

---

## 2. Alteinträge & Legacy-Code

### 2.1 Veraltete Gerätevoraussetzung `armv7`
- **Stelle:** `ios/App/App/Info.plist` → `UIRequiredDeviceCapabilities`
- **Problem:** `armv7` ist die 32-Bit-Architektur. Die App braucht ohnehin iOS 15 und läuft damit nur auf 64-Bit-Geräten. Aktuelle Xcode-Vorlagen tragen `arm64` ein.
- **Empfehlung:**
  ```xml
  <key>UIRequiredDeviceCapabilities</key>
  <array><string>arm64</string></array>
  ```
- **Priorität:** Mittel

### 2.2 `@UIApplicationMain` ist veraltet
- **Stelle:** `ios/App/App/AppDelegate.swift`, Zeile 4
- **Problem:** Ab Swift 6 gibt es dafür eine Warnung, empfohlen ist `@main`. Außerdem stehen leere Methoden mit Vorlagenkommentaren im AppDelegate.
- **Empfehlung:** `@UIApplicationMain` durch `@main` ersetzen und die leeren Methoden `applicationWillResignActive`, `…DidEnterBackground`, `…WillEnterForeground`, `…DidBecomeActive` und `…WillTerminate` streichen.
- **Priorität:** Niedrig

### 2.3 Versionsnummer im iOS-Projekt veraltet
- **Stelle:** `ios/App/App.xcodeproj/project.pbxproj`: `MARKETING_VERSION = 4.7`, `CURRENT_PROJECT_VERSION = 1`
- **Problem:** Die App zeigt 5.83 an, der Store würde 4.7 anzeigen. Außerdem muss jeder Upload eine höhere Build-Nummer haben.
- **Empfehlung:** `MARKETING_VERSION = 5.83` setzen und die Build-Nummer bei jedem Upload erhöhen.
- **Priorität:** Mittel

### 2.4 Nicht mehr aufgerufene Funktionen
- **Stelle:** `dist/playground.js`, Funktionen `mogState` und `mogHub`
- **Problem:** Sie werden nirgends aufgerufen. Das ist ein Überbleibsel aus der Zeit vor 5.79/5.82, als Match or Ghost noch ein eigener Hub war.
- **Empfehlung:** Löschen, nachdem du zugestimmt hast; laut AGENTS-Arbeitsweise lösche ich nicht eigenmächtig. Sonst wurde kein toter Code gefunden: Von 264 Funktionen werden 262 genutzt, und keine ist doppelt definiert.
- **Priorität:** Niedrig

### 2.5 Service Worker ist in der iPhone-App wirkungslos
- **Stelle:** `dist/app.js:949`, `dist/sw.js`
- **Problem:** Hier gibt es kein Problem. Die Registrierung ist mit `!iphoneApp` abgesichert, und in der App kommen alle Dateien aus dem Paket. Ich erwähne es nur, damit niemand später wundert, warum `sw.js` in der App liegt.
- **Empfehlung:** Keine.
- **Priorität:** –

---

## 3. Urheber- & Markenrechte

### 3.1 Kategorie „Vice Vibes“ mit GTA 6 und Vice City
- **Stelle:** `dist/vice.js`, Zeile 3 („We got this before GTA 6.“), Zeile 4 („I'm so hyped for Vice City.“) und Zeile 42 („It's giving Vice City.“)
- **Problem:** „GTA“ und „Vice City“ sind Marken von Take-Two/Rockstar. Die Kategorie mit Neonlook, Alligator und Pink lehnt sich als Ganzes an das Spiel an. Einzelne Erwähnungen im Sprachgebrauch sind meist unkritisch. Das Gesamtpaket erweckt aber eine Nähe, die Apple nach Richtlinie 5.2.1 bemängeln kann.
- **Empfehlung:** Die drei Karten neutral formulieren, z. B. „We got flying taxis before the new game dropped.“ und „It's giving Miami night.“. Die Kategorie heißt bereits „Vice Vibes“, das ist in Ordnung. Vor dem Release juristisch prüfen lassen.
- **Priorität:** Mittel

### 3.2 Echte Person als Kategorie-Untertitel
- **Stelle:** `dist/indie.js:2` → `topicHints.push('Pete Doherty · UK Indie')`
- **Problem:** Der Name eines realen Musikers erscheint als Untertitel einer Kategorie und wirkt dadurch wie ein Bezug oder eine Empfehlung. Das berührt das Persönlichkeitsrecht und die Richtlinie 5.2.1. Es weicht auch von deiner Vorgabe ab, nur erfundene Namen zu verwenden.
- **Empfehlung:** `topicHints.push('UK Indie · Gigs & Bands')`
- **Priorität:** Mittel

### 3.3 Filmtitel „Bad Santa“
- **Stelle:** `dist/phrases.js:2` (Untertitel „Weihnachten · Bad Santa“) und `dist/moods.js:33` (Klangthema „Bad Santa“)
- **Problem:** „Bad Santa“ ist ein Filmtitel. Als bloßer Ausdruck ist das Risiko gering, als Name einer Kategorie und eines Klangthemas eher nicht.
- **Empfehlung:** In „Grumpy Santa“ umbenennen. Lernstände bleiben erhalten, weil Kategorien nach Nummer gespeichert werden.
- **Priorität:** Niedrig
- **Erledigt 19.12.2026:** Untertitel und Klangthema heißen jetzt „Grumpy Santa“. Store-Texte stehen in docs/APPSTORE.md.

### 3.4 Marken in Lernkarten (bewusst belassen)
- **Stelle:** Karten mit TikTok (9×), Instagram (3×), ChatGPT (2×), Netflix, YouTube, Twitch, Tinder, Hinge, Bumble, Chelsea (2×), Rolex/„Rollie“, „Spider-Verse“ in `usage.js:95`
- **Problem:** Hier liegt keines vor. Die Marken werden nur erwähnt, so wie man im Alltag über sie spricht, und kennzeichnen nicht die App. Das entspricht der Einschätzung in `docs/Rechtliches.md`.
- **Empfehlung:** In den Store-Texten, Screenshots und Schlüsselwörtern keine dieser Marken verwenden. Dort wäre es ein Ablehnungsgrund nach Richtlinie 2.3.7.
- **Priorität:** Niedrig

### 3.5 „iPhone“ in Texten der App
- **Stelle:** `dist/app.js`, 18 Stellen, z. B. „iPhone-App“, „iPhone-Einstellungen“, „iPhone-Tastatur“
- **Problem:** Die Verwendung ist korrekt, weil sie sich beschreibend auf das Gerät bezieht. Der App-Name „Chufflet“ enthält keine Apple-Begriffe.
- **Empfehlung:** In den Store-Texten Apples Schreibweise einhalten, also „iPhone“ und nicht „Iphone“. Keine Apple-Geräte in Screenshot-Rahmen außer den offiziellen Vorlagen verwenden.
- **Priorität:** Niedrig

### 3.6 KI-erzeugte Maskottchen und Bilder
- **Stelle:** `dist/mascot-*.webp`, `crush-dogs.webp`, `dog-outfits.webp`, `hall-of-fame.webp`, `magic-christmas.webp` (laut `docs/Rechtliches.md` mit Google Gemini erstellt)
- **Problem:** Rein KI-erzeugte Bilder sind meist nicht urheberrechtlich geschützt, du kannst sie also nicht gegen Nachahmer verteidigen. Sie dürfen außerdem keine fremden Figuren, Logos oder Wappen enthalten. Das bekannte Wappen ist bereits entfernt.
- **Empfehlung:** Vor dem Release alle Bilder noch einmal ansehen, besonders neue seit 5.26. Gemini-Nutzungsbedingungen für kommerzielle Nutzung bestätigen. Juristisch prüfen lassen, wenn die Figuren als Marke dienen sollen.
- **Priorität:** Mittel

### 3.7 Lizenzen von Schriften, Stimme und Bibliotheken
- **Stelle:** `dist/fonts/Inter-OFL.txt`, `InstrumentSerif-OFL.txt`, `dist/audio/FLITE-LICENSE.txt`, `dist/Capacitor-LICENSE.txt`, Angaben unter „Über Chufflet“
- **Problem:** Kein Problem gefunden. Inter und Instrument Serif stehen unter der SIL Open Font License, FLITE unter einer BSD-artigen Lizenz, Capacitor und die Plugins unter MIT. Keine GPL, also kein Konflikt mit dem App Store. Die Pflichtangaben sind vorhanden.
- **Empfehlung:** Der Lizenzhinweis nennt nur Capacitor. Die vier Plugins (Filesystem, Haptics, Local Notifications, Share) und die Bibliothek `ion-ios-filesystem` stehen auch unter MIT und sollten ergänzt werden: „Capacitor und Capacitor-Plugins (MIT)“.
- **Priorität:** Niedrig

### 3.8 Teilen-Link zeigt auf die workers.dev-Adresse
- **Stelle:** `dist/app.js:104` (`appUrl`), verwendet in allen Teilen-Texten (`playground.js:359`, `515`, `751`)
- **Problem:** Geteilte Ergebnisse verlinken auf die Testversion unter `*.workers.dev`, deren Adresse deinen Namen enthält. Im App-Store-Kontext wirkt das unfertig und gibt deinen Namen weiter.
- **Empfehlung:** Später auf eine eigene Domain oder den App-Store-Link umstellen. Bis dahin ist die Adresse eine bewusste Entscheidung.
- **Priorität:** Mittel

---

## 4. Datenschutz, Privacy Manifest & Berechtigungen

### 4.1 Fehlende Begründung zum Sichern von Fotos → Absturz
- **Stelle:** `ios/App/App/Info.plist`; Auslöser `dist/progress.js:420` (Recap-Bild als PNG) → `dist/app.js:294` `saveFile` → `Share.share({files:[…]})`
- **Problem:** Die App teilt ein PNG über das iOS-Teilen-Menü. Tippt man dort auf „Bild sichern“, braucht iOS den Schlüssel `NSPhotoLibraryAddUsageDescription`. Ohne ihn beendet iOS die App sofort. Prüfer testen das Teilen häufig.
- **Empfehlung:**
  ```xml
  <key>NSPhotoLibraryAddUsageDescription</key>
  <string>Chufflet speichert dein Recap-Bild in deinen Fotos, wenn du „Bild sichern“ wählst.</string>
  ```
- **Priorität:** **Hoch**

### 4.2 Kein Privacy Manifest für die App
- **Stelle:** Fehlt: `ios/App/App/PrivacyInfo.xcprivacy`
- **Problem:** Capacitor selbst bringt ein leeres Manifest mit. Das Plugin `@capacitor/filesystem` liest aber Datei-Zeitstempel (`IONFileStructures+Converters.swift`: `creationDate`, `modificationDate`). Das ist eine „Required Reason API“, Kategorie File Timestamp. Die Plugins Haptics, Local Notifications und Share bringen gar kein Manifest mit. Ob die eingebundene Bibliothek `ion-ios-filesystem` 2.0.1 eines hat, konnte ich von hier nicht prüfen. Apple meldet fehlende Angaben beim Upload (ITMS-91053) und lehnt sie seit 2024 ab.
- **Empfehlung:** Ein eigenes Manifest im App-Ziel anlegen und in Xcode dem Target „App“ hinzufügen:
  ```xml
  <?xml version="1.0" encoding="UTF-8"?>
  <!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
  <plist version="1.0"><dict>
    <key>NSPrivacyTracking</key><false/>
    <key>NSPrivacyTrackingDomains</key><array/>
    <key>NSPrivacyCollectedDataTypes</key><array/>
    <key>NSPrivacyAccessedAPITypes</key><array>
      <dict>
        <key>NSPrivacyAccessedAPIType</key><string>NSPrivacyAccessedAPICategoryFileTimestamp</string>
        <key>NSPrivacyAccessedAPITypeReasons</key><array><string>C617.1</string></array>
      </dict>
    </array>
  </dict></plist>
  ```
  C617.1 bedeutet: Zeitstempel von Dateien im eigenen App-Container. Das passt, weil nur der Cache-Ordner beschrieben wird. Nach dem Archivieren in Xcode unter „Generate Privacy Report“ kontrollieren, ob weitere Kategorien gemeldet werden, z. B. UserDefaults durch eine Bibliothek.
- **Priorität:** **Hoch**

### 4.3 Tracking, Werbung, Analytics
- **Stelle:** ganzes Projekt
- **Problem:** Keins. Es gibt keine Analytics-, Werbe- oder Tracking-SDKs und keine Anfragen an fremde Server. `fetch` holt nur `/version.json` und `/audio/*.mp3` aus dem App-Paket. Eine ATT-Abfrage (App Tracking Transparency) ist **nicht nötig**.
- **Empfehlung:** In App Store Connect unter „App-Datenschutz“ angeben: **„Keine Daten erfasst“**. Hinweis: Die Sprachausgabe nutzt die iPhone-Stimmen. Ob iOS dafür einen Online-Dienst verwendet, entscheidet das System und nicht die App. Das betrifft das Datenschutz-Label also nicht.
- **Priorität:** –

### 4.4 Benachrichtigungen
- **Stelle:** `dist/app.js:66` (`LocalNotifications`)
- **Problem:** Keins. Lokale Erinnerungen brauchen keinen Info.plist-Schlüssel, iOS fragt selbst. Die App fragt erst, wenn man die Erinnerung einschaltet, und nicht schon beim Start. So will Apple es haben.
- **Empfehlung:** `CFBundleDevelopmentRegion` von `en` auf `de` stellen, damit der Systemdialog zur Erlaubnis, das Teilen-Menü und Ähnliches auf Deutsch erscheinen. Wenn du auch auf Englisch anbieten willst, braucht es eine Lokalisierung.
- **Priorität:** Mittel (wegen der Sprache)

### 4.5 Konto-Löschung
- **Stelle:** –
- **Problem:** Entfällt, weil es keine Benutzerkonten gibt. Lernstände liegen nur auf dem Gerät. Eine Funktion zum Zurücksetzen und Löschen gibt es unter Optionen → Daten.
- **Empfehlung:** Keine.
- **Priorität:** –

### 4.6 Datenschutzerklärung, Impressum, Support-URL
- **Stelle:** `dist/app.js:105` (`const about={contact:'',imprint:''}`), Entwürfe in `docs/rechtliches-entwurf/` (datenschutz.html, impressum.html, support.html)
- **Problem:** App Store Connect verlangt eine öffentlich erreichbare Datenschutz-URL und eine Support-URL. Die Entwürfe gibt es, aber Name, Anschrift und E-Mail fehlen noch, und die Seiten sind nicht veröffentlicht. In der App fehlen Impressum und Kontakt.
- **Empfehlung:** Angaben ergänzen, die drei Seiten veröffentlichen und `about` füllen.
- **Priorität:** **Hoch** (ohne Datenschutz-URL kann man die App nicht einreichen)

### 4.7 Verschlüsselungs-Angabe
- **Stelle:** `ios/App/App/Info.plist`
- **Problem:** Ohne `ITSAppUsesNonExemptEncryption` fragt App Store Connect bei jedem Upload nach der Exportkontrolle.
- **Empfehlung:**
  ```xml
  <key>ITSAppUsesNonExemptEncryption</key><false/>
  ```
- **Priorität:** Niedrig

---

## Weitere Review-Risiken (außerhalb der 4 Bereiche)

- **Richtlinie 4.2 (Mindestfunktion / „nur eine Website“)**
  - Capacitor-Apps werden manchmal abgelehnt, wenn sie wie eine eingepackte Website wirken.
  - Für Chufflet spricht dagegen, dass es ganz offline läuft und Haptik, Erinnerungen und Teilen nutzt.
  - Diese Funktionen in der Review-Notiz an Apple ausdrücklich nennen.
  - Priorität: Mittel
- **Altersfreigabe**
  - Es gibt derbe Slang-Karten (Stilebene „derb“, z. B. „broke AF“) und anzüglichen Humor (z. B. „String-Tanga“).
  - Im Fragebogen „Schimpfwörter oder derber Humor: selten/leicht“ angeben. Daraus ergibt sich voraussichtlich 13+.
  - Priorität: Mittel
- **Querformat**
  - Die App erlaubt Querformat links und rechts. Dafür gibt es nur eine einzige Anpassung im CSS (`style.css:765`).
  - Wenn das nicht ausdrücklich gewollt ist, in der Info.plist nur `UIInterfaceOrientationPortrait` erlauben. Das passt zu „ausschließlich iPhone“ und erspart Darstellungsfehler im Review.
  - Priorität: Mittel

---

## Zusammenfassung nach Priorität

| Priorität | Punkte |
|---|---|
| **Hoch** | 4.1 Fotos-Begründung (Absturz) · 4.2 Privacy Manifest · 4.6 Datenschutz-/Support-URL und Impressum |
| **Mittel** | 1.1 doppelte Oberfläche beim Start · 2.1 armv7 · 2.3 Versionsnummer · 3.1 GTA/Vice City · 3.2 Pete Doherty · 3.6 KI-Bilder prüfen · 3.8 Teilen-Link · 4.4 Entwicklungssprache de · Querformat · Altersfreigabe · Review-Notiz |
| **Niedrig** | 1.2 generierte Konfiguration · 1.3 CSS zusammenführen · 2.2 @main · 2.4 tote Funktionen · 3.3 Bad Santa · 3.4/3.5 Store-Texte · 3.7 Lizenzhinweis Plugins · 4.7 Verschlüsselung |

Juristisch prüfen lassen vor dem Release: 3.1, 3.2, 3.6 und die Markenrecherche „Chufflet“ (siehe `docs/Rechtliches.md`).
