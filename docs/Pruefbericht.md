# Chufflet – Prüfbericht (Stand 5.33, 16.12.2026)

Grundlage: alle Dateien in `dist/` (JS, CSS, HTML, Service Worker, Bilder, Fonts) sowie `ios/`, `tests/` und das Repo-Wurzelverzeichnis.

Neben dem Lesen des Codes liefen folgende Prüfungen:
- Automatische Kontrastmessung über alle 6 Looks, jeweils hell und Nacht, auf den Seiten Start, Quiz, Optionen, Brain Check und Loot
- Suche nach ungenutzten Funktionen, CSS-Klassen und Dateien
- Messung der Bildgrößen und Auswertung der Schriftgrößen
- Die 5 Test-Suites

**Umgesetzt in 5.34**, mit diesen Abweichungen vom Vorschlag:
- K2: Variante A (Beere auf Pink). Nachts bleibt die Schrift weiß, dafür wird das Pink dunkler (#a83a76).
- W6: Nur „Mind the gap“ wurde auf 11 px angehoben. Der 9-px-Stern ist reine Verzierung und bleibt.
- A1: Der Options-Reiter „Weiter“ enthielt nur die doppelte Maskottchen-Auswahl und ist entfallen.
- A3: Die beiden Lizenztexte wurden zusammengeführt. Die genauere Copyright-Zeile aus den gelöschten Dateien steht jetzt in den verlinkten.
- A4: Das App-Icon bleibt unverändert, weil verlustfrei nur 4 % zu holen sind.
- A5: Der Bild-Cache heißt jetzt `vybsy-img-v2`, alte Bild-Caches werden gelöscht.
- A6: Nur 47 Angaben entfernt, die durch denselben Selektor später ohnehin überschrieben werden. Der Screenshot-Vergleich (30 Ansichten) zeigt keinen sichtbaren Unterschied.

---

## 🔴 Kritisch / Blocker

### K1 · Miami Nacht: aktive Umschalter sind unsichtbar
**Datei:** `dist/style.css` – Block `:root.night[data-season="2"]` (Miami Nacht, eingeführt in 5.29/5.30)

**Problem:** `--pop:#3a2030` ist dunkel. Mehrere Komponenten nutzen `--pop` aber als *hellen* Hintergrund mit fest dunklem Text (#152d30). Die Messung ergab:

| Stelle | Kontrast |
|---|---|
| Brain Check, aktiver Umschalter „Übersicht“ | **1,01 : 1** (praktisch unsichtbar) |
| Kalender `.active` | betroffen |
| `.rangePick` | betroffen |
| aktive `.trainingModes` | betroffen |
| `.heartTab[aria-pressed=true]` | betroffen |
| `.toplink` | betroffen |

In allen anderen Looks ist `--pop` auch nachts hell, deshalb fällt der Fehler nur in Miami auf.

**Fix** (eine Zeile ersetzen):
```css
:root.night[data-season="2"]{--paper:#170e13;--card:#25161f;--lime:#ff70b5;--pop:#ffc2df;--ink:#ff9fcf;--border:#46283a;--muted:#c4a9b8;--text:#fbeef5}
```
Mit #ffc2df liegt dunkler Text bei ca. 12 : 1.

### K2 · Miami: weiße Schrift auf Pink ist zu kontrastarm
**Datei:** `dist/style.css` – Miami-Regeln für Hero, Ticker, Abschnitts-Pillen und `#points`

**Problem:** Weiß auf #ff70b5 hat nur **2,55 : 1** und fällt bei WCAG durch (nötig sind 4,5 : 1, bei großer Schrift 3 : 1). Betroffen sind:
- Ticker-Wörter
- Abschnitts-Pillen (16,7 px fett)
- „0 XP“
- Hero-Untertitel und Hero-Text

**Fix, Variante A** (Pink bleibt, Schrift wird dunkle Beere, 5,99 : 1):
```css
[data-season="2"] .ticker,[data-season="2"] .ticker .tw,
[data-season="2"] .spotGroup h2>span,[data-season="2"] #points{color:#4a0b2c}
```
**Fix, Variante B** (weiße Schrift bleibt, Flächen werden kräftigeres Pink #d42a80, 4,73 : 1):
```css
:root[data-season="2"]{--pink:#d42a80}
```
Variante B ändert den Look sichtbar. Variante A bleibt näher am heutigen Rosa. **Empfehlung: A.**

---

## 🟠 Wichtig

### W1 · Service Worker blockiert beim ersten Start bis zu 25 MB Audio
**Datei:** `dist/sw.js:88–92`

**Problem:** `onactivate` wartet mit `await retryMedia()` auf den Download aller 23 Audiotracks (ca. 25 MB). Solange die Aktivierung läuft, warten Abrufe der Seite auf den Worker. Folge: Bilder und Audio, die erst später geladen werden, hängen beim ersten Besuch, bei schwachem Netz sehr lange. (Im iPhone-App-Wrapper ist der SW nicht aktiv, aber Safari ist die Testversion.)

**Fix:**
```js
self.onactivate=e=>e.waitUntil((async()=>{
 await self.clients.claim()
 for(const k of await caches.keys())if(/^vybsy-\d+$/.test(k)&&k!==version)await caches.delete(k)
})())
```
Zusätzlich in `dist/app.js` nach der SW-Registrierung (bei Zeile ~934) den Download nach dem Laden der Seite anstoßen:
```js
addEventListener('load',()=>setTimeout(()=>navigator.serviceWorker.controller?.postMessage('retry-media'),3000),{once:true})
```

### W2 · Jeder App-Start prüft ca. 20 Dateien neu beim Server, ohne Timeout
**Datei:** `dist/sw.js:110`

**Problem:** `fetch(req,{cache:'no-cache'})` gilt für alle Dateien, auch für die mit `?v=`-Versionsnummer. Diese ändern sich nie, solange `?v=` gleich bleibt. Bei schlechtem Netz (U-Bahn) hängt der Start, bis der Request scheitert. Ein Timeout gibt es nicht.

**Fix** (ersetzt Zeile 110): Dateien mit `?v=` kommen direkt aus dem Cache. Alles andere wird aus dem Netz geholt, nach 3 s ohne Antwort aus dem Cache.
```js
 if(url.search.startsWith('?v=')){
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req)))
  return
 }
 e.respondWith((async()=>{
  const cache=await caches.open(version),key=req.mode==='navigate'?'/':req
  const net=fetch(req,{cache:'no-cache'})
  const late=new Promise(r=>setTimeout(r,3000)).then(()=>cache.match(key))
  try{return await Promise.race([net,late.then(hit=>hit||net)])}
  catch{return await cache.match(key)||Response.error()}
 })())
```

### W3 · Falsche Meldung bei leeren Listen
**Datei:** `dist/app.js:513`

**Problem:** Bei leerer Merkliste („Heart Eyes“) oder leerem „Heartbreak Club“ erscheint „Keine offenen Fehler“. Das passt nur zu „My Bad!“.

**Fix:**
```js
 if(!ids?.length)return notify(t===favorites?'Noch keine Lieblinge gespeichert':t===broken?'Heartbreak Club ist leer':'Keine offenen Fehler')
```

### W4 · Options-Beschriftungen mit zu wenig Kontrast
**Datei:** `dist/style.css:1370, 1384, 1386`

**Problem:** `opacity:.7` auf `--text` ergibt **3,29 : 1** bei 12 px. Außerdem gibt es zwei doppelte `.lookHint`-Regeln, die sich widersprechen (Zeilen 1384 und 1386).

**Fix**, Zeilen 1370 bis 1386 zusammenfassen:
```css
.settings .lookSec .lookLabel{margin:16px 0 8px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--muted)}
.settings .lookSec h3+.lookLabel{margin-top:4px}
.settings .lookSec .lookHint{font-size:12px;color:var(--muted);margin:-4px 0 0}
.settings .lookSec .lookHint+label{margin-top:10px}
```

### W5 · Schriften werden nicht vorgeladen, dadurch springt das Layout
**Datei:** `dist/index.html` (`<head>`)

**Problem:** Wegen `font-display:swap` erscheint zuerst die Systemschrift, danach springt der Text beim Wechsel auf Inter bzw. Instrument Serif. Das ist besonders beim großen Serif-Titel sichtbar.

**Fix** (in den `<head>` vor `style.css`):
```html
<link rel="preload" href="fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/instrument-serif.woff2" as="font" type="font/woff2" crossorigin>
```

### W6 · Zu kleine Schriftgrößen auf dem iPhone
**Datei:** `dist/style.css`

**Problem:** Im CSS gibt es 30 verschiedene px-Größen. Für den Touch-Einsatz sind einige zu klein:

| Stelle | Größe |
|---|---|
| Rang-Stern (`:786`) | 9 px |
| „Mind the gap“ (`:1038`) | 10 px |
| Nav-Buttons und Labels (z. B. `:35`, `:157`, `:817`, teils dreifach definiert) | 11 px, 19× |

Apple empfiehlt mindestens 11 pt, und Text, der Informationen trägt, sollte 12 px oder mehr haben.

**Fix:**
```css
/* style.css:786 */  font-size:11px;
/* style.css:1038 */ font-size:11px;
```
Ein vollständiger Umbau auf eine Größenskala (11 / 12 / 13 / 15 / 17 / 20 / 28 / 34) wäre der saubere Weg. Das ist ein größerer Eingriff und gehört in einen eigenen Schritt.

### W7 · Grenzwertige Kontraste
- `.flame`, 12 px: **4,30 : 1**. Fix: `color:var(--text)` statt `--muted`.
- Miami Nacht „10 XP“: **4,34 : 1**. Erledigt sich mit K1/K2.
- Loot `.chartPicker` Lila #cbbaff wirkt in Miami als Fremdfarbe. Fix: `[data-season="2"] .chartPicker{--pick:var(--pink)}` (Variablenname bei Umsetzung prüfen).

### W8 · Tag/Nacht-Stimmung wird nur beim Start berechnet
**Datei:** `dist/app.js:694` (`applyTheme`)

**Problem:** `dataset.dayTime` wird nur in `applyTheme` gesetzt. Bleibt die App über den Abend offen, stimmt die Szene nicht mehr.

**Fix** (in den bestehenden `visibilitychange`-Handler bei Zeile 927):
```js
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){scheduleReminder();applyTheme(state.theme)}})
```

---

## 🟢 Aufräumen & Optimieren

### A1 · Toter Code (Löschvorschlag)

| Datei / Stelle | Was | Warum weg |
|---|---|---|
| `dist/progress.js:225–228` | `function homeRewards(){…}` | wird nirgends aufgerufen |
| `dist/app.js:334` | `fresh.miamiArt=false` | Palmen/Sonne seit 5.31 entfernt |
| `dist/app.js:694` | `miamiArt:state.miamiArt,` im `Object.assign` | kein CSS nutzt `data-miami-art` mehr |
| `dist/app.js:710` | `state.miamiArt=false;document.documentElement.dataset.miamiArt='false'` | dito |
| `dist/app.js:735` | `if(this.id==='miamiArt')…` im Toggle | Schalter existiert nicht mehr |
| `dist/app.js:786` | zweite Maskottchen-Auswahl unter „Weiter“ | doppelt zu „Vorlagen › Startseite“ |

**Wichtig für Lernstände:** `miamiArt` steht nur im Look-State. Wenn es entfällt, gehen keine Lernstände verloren, und `loadState()` ignoriert das alte Feld einfach.

### A2 · Ungenutzte CSS-Regeln (Löschvorschlag)

| Datei / Stelle | Selektor |
|---|---|
| `dist/style.css:188` | `.tabs` |
| `dist/style.css:190` | `.chartHead`, `.palettes` |
| `dist/style.css:343–344` | `.palettes`, `.seasons` |
| `dist/style.css:565` | `.homeStrip .sep` |
| `dist/style.css:730` | `.fineTabs` |
| `dist/style.css:853`, `:856` | `.passInfo` |

Vor dem Löschen prüfe ich jede Regel nochmals per Suche in allen JS-Dateien, auch auf dynamisch zusammengesetzte Klassennamen.

### A3 · Ungenutzte Dateien (Löschvorschlag)

| Pfad | Größe / Grund |
|---|---|
| `shots/ldn-360.png`, `shots/ldn-430.png` (Repo-Wurzel) | versehentlich in 5.26 eingecheckte Screenshots |
| `dist/crush-v23-180.png`, `-192.png`, `-512.png`, `crush-v23-1024.webp` | altes Icon, nirgends verlinkt |
| `dist/vybsy-v23.webmanifest` | altes Manifest, nirgends verlinkt |
| `dist/fonts/OFL-Inter.txt`, `dist/fonts/OFL-InstrumentSerif.txt` | Duplikate der verlinkten `Inter-OFL.txt` / `InstrumentSerif-OFL.txt` |

### A4 · Bilder verkleinern (Ladezeit)

| Datei | Jetzt | Vorschlag |
|---|---|---|
| `crush-dogs.webp` | 2172×724, 273 KB | 1086×362, ca. 80 KB |
| `dog-outfits.webp` | 298 KB | halbe Auflösung, ca. 90 KB |
| `magic-christmas.webp` | 289 KB | halbe Auflösung, ca. 90 KB |
| Fehler-Maskottchen | 640×640, je 128 KB | 480×480, ca. 60 KB |
| `crush-v24-512.png` | 225 KB | mit `pngquant` ca. 80 KB |

Auf einem iPhone mit 3× Auflösung sind ca. 430 px Breite × 3 = 1290 px das Maximum. Bei Bildern, die nur halbbreit angezeigt werden, reicht die Hälfte.

Zum Vergleich: Der SW lädt beim Installieren 60 Dateien mit 2,0 MB vor. Diese Menge sinkt dadurch spürbar.

### A5 · Bild-Cache wird nie aufgeräumt
**Datei:** `dist/sw.js` (`images='vybsy-img-v1'`)

**Problem:** Gelöschte oder umbenannte Bilder bleiben für immer im Cache, z. B. die alten Punk-Icons und `miami.svg`.

**Fix** im `onactivate`:
```js
 const img=await caches.open(images)
 for(const r of await img.keys())if(!(await fetch(r,{method:'HEAD'}).catch(()=>null))?.ok)await img.delete(r)
```
(Nur online sinnvoll. Alternativ beim nächsten Bild-Umbau den Namen auf `vybsy-img-v2` setzen und `v1` löschen. Das ist einfacher und wird empfohlen.)

### A6 · CSS-Struktur
`dist/style.css` hat 129 KB und 807 Regeln. Viele Komponenten sind mehrfach überschrieben:
- `.tile` 6×
- `.hero` 4×
- Navigation 4×

Dazu kommen 9 `!important`. Das funktioniert, macht aber jede Designänderung fehleranfällig, wie bei den Miami-Fixes zu sehen war.

**Empfehlung:** In einem eigenen Schritt pro Komponente die Überschreibungen zu einer Regel zusammenführen, ohne sichtbare Änderung und mit Screenshot-Vergleich vorher und nachher.

### A7 · Veraltete Funktionen im Backup-Code
**Datei:** `dist/app.js:264`, `:305`

**Problem:** `escape`/`unescape` sind veraltet, funktionieren aber in Safari weiterhin.

**Fix** (gleiche Ausgabe, bestehende Backups bleiben lesbar):
```js
// 264
if(text.startsWith('VYBSY1:'))text=new TextDecoder().decode(Uint8Array.from(atob(text.slice(7)),c=>c.charCodeAt(0)))
// 305
const code='VYBSY1:'+btoa(String.fromCharCode(...new TextEncoder().encode(backupText())))
```
Bei sehr großen Backups (> 100 KB) kann der Spread `...` zu Stack-Fehlern führen. Dann in Blöcken von 8 KB umwandeln. Vor der Umsetzung teste ich mit einem echten Backup.

---

## Geprüft und unkritisch
- **`querySelector(...)` ohne `?.`** (`app.js:473`, `526`, `697`, `705–711`, `778`, `heartbeat.js:26`, `moods.js:47`, `progress.js:314`): Alle Stellen laufen nur auf der Seite, die das Element selbst gerade gerendert hat. Kein Absturzrisiko.
- **Datumslogik:** Alle Tagesberechnungen nutzen `T12:00`. Kein Sommerzeit- oder Zeitzonen-Fehler.
- **Event-Listener:** Recap (`progress.js:550/553`) meldet sich sauber ab. `weather.js` bricht alte Animationen per `cancelAnimationFrame` ab.
- **Lernstände:** `loadState()` filtert Felder per Whitelist. Alte Looks werden korrekt migriert (Original 3 → Miami).
- **Tests:** alle 5 Suites grün.

## Was ich nicht prüfen konnte
- **Echtes iPhone:** Safe Areas, Haptik und Audio-Wiedergabe im Capacitor-Wrapper sind nur per Emulation in Chromium geprüft. Ein kurzer Screenshot-Durchlauf auf deinem iPhone (Start, Quiz, Optionen in Miami Nacht) wäre hilfreich.
- **Live-Seite vybsy.vercel.app:** von hier nicht erreichbar. Die Ladezeiten oben sind aus den Dateigrößen abgeleitet, nicht gemessen.
