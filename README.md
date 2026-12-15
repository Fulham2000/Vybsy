# Vybsy · Version 1.5

[App öffnen](https://vybsy.fulham1969.chatgpt.site)

Vybsy ist eine deutschsprachige Web-App zum Üben von englischer Umgangssprache. Sie enthält 2.025 Lernkarten in 27 Kategorien, den Playground, persönliche Wiederholungen und Statistiken.

## Lokal starten

Im Projektordner mit Python 3 starten.

```sh
python3 -m http.server 8000 --directory dist
```

Danach [localhost öffnen](http://localhost:8000/). Beim Hosting muss der Inhalt von `dist` direkt im Stammverzeichnis der Website liegen. Für die Offline-Funktion ist HTTPS oder localhost erforderlich.

## Inhalte und Speicherung

- `dist/phrases.js` enthält die Lernkarten. Die Karten-IDs verknüpfen die Inhalte mit gespeicherten Lernständen und Audioaufnahmen.
- `dist/playground.js` und `dist/app.js` steuern die Übungen.
- `dist/progress.js` und `dist/heartbeat.js` verwalten Lernfortschritt und Merklisten.
- `dist/fonts/` enthält die Schriften Inter und Instrument Serif (SIL Open Font License).
- `dist/audio/` enthält die Aussprache für die ersten 1.000 Karten und die FLITE-Lizenz. Für die übrigen Karten nutzt die App eine englische Systemstimme.
- Lernstände und Favoriten bleiben im lokalen Browserspeicher der jeweiligen Website. Sie sind nicht Teil dieses Repositorys.

## Tests mit Node.js

Die Tests laufen mit simuliertem Browserspeicher ohne weitere Pakete.

```sh
node tests/cards.cjs
node tests/games.cjs
node tests/stress.cjs
```

Die Tests prüfen Karten, Antwortoptionen, vollständige Runden und die Übernahme älterer Spielstände. Die Sprachausgabe und die Bedienung auf einem echten Gerät erfordern separate Tests.
