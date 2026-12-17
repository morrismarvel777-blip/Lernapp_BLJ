# Lernland

Ein deutschsprachiges Lernspiel für Kinder von 3 bis 8 Jahren. In zehn Welten warten 51 Themen, vom Entenzählen über das Bauen von Wörtern bis zum Steuern eines Roboters.

## Sofort spielen

1. Lade das [Projekt als ZIP](https://github.com/morrismarvel777-blip/Lernapp_BLJ/archive/refs/heads/main.zip) herunter und entpacke es.
2. Öffne **spiel.html** in einem Browser. Die Datei enthält das komplette Spiel und funktioniert offline.
3. Wähle ein Profil und tippe auf **Abenteuer starten**.

## Vorlesen

Öffne **Ton und Stimme** über den Lautsprecher. Die Auswahl von **Kerstin** oder **Thorsten** aktiviert das Vorlesen. Eine Hörprobe und drei Geschwindigkeiten helfen bei der Wahl. Das Spiel speichert Stimme, Tempo und Vorlesen pro Profil. Diese Einstellungen sind auch im Erwachsenenbereich verfügbar.

Die deutschen Ansagen wurden vorab mit Piper synthetisiert. Alle Sprachclips sind eingebettet, es gibt keine Anfragen an einen Sprachdienst. Namen bleiben auf dem Bildschirm. Die Sprachmodelle sind nicht Teil des Projekts.

- [Kerstin, Modellbeschreibung](https://huggingface.co/rhasspy/piper-voices/blob/main/de/de_DE/kerstin/medium/MODEL_CARD)
- [Thorsten, Modellbeschreibung](https://huggingface.co/rhasspy/piper-voices/blob/main/de/de_DE/thorsten/medium/MODEL_CARD)

## Lokal entwickeln

Die App läuft mit Node.js ab Version 18 ohne zusätzliche Pakete. Starte im Projektordner den lokalen Server.

```sh
node server.cjs
```

Öffne [Lernland auf diesem Computer](http://127.0.0.1:4173/). Unter Windows kannst du dafür auch `Start.cmd` verwenden. Diese Variante lädt die einzelnen Quelldateien über `index.html` und unterstützt die Installation als Progressive Web App in geeigneten Browsern.

## Aufbau

- `voice.js` ordnet den Aufgaben deutsche Ansagen zu. `kerstin.js` und `thorsten.js` enthalten die MP3-Clips.
- `games.js` enthält die Themen und erzeugt Aufgaben.
- `app.js`, `views.js` und `playground.js` steuern Profile, Navigation und Spielabläufe.
- `art.js`, `fox.svg` und `style.css` enthalten Illustrationen und Gestaltung.
- `sw.js` und `app.webmanifest` ermöglichen die Offline-Nutzung der Web-App. Bei Änderungen an den Dateien die Cache-Version in `sw.js` erhöhen.
- `spiel.html` ist eine eigenständige Kopie der aktuellen Version. Änderungen an den Quelldateien werden dort nicht automatisch übernommen.

## Profile und Datenschutz

Profile, Bilder und Spielstände bleiben im jeweiligen Browser gespeichert. Die Einzeldatei und die Web-App verwenden getrennte Spielstände. Die PIN ist eine einfache Kindersperre und wird lokal unverschlüsselt gespeichert. Bitte beim ersten Start ändern und keine vertrauliche PIN verwenden.

Weitere Informationen stehen in der [Kurzanleitung](Anleitung.txt). Für die mitgelieferte Schrift Fredoka gilt die [SIL Open Font License](Fredoka-Lizenz.txt).
