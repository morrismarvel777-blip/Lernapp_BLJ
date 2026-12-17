# Lernland

Deutschsprachiges Lernspiel für Kinder von 3 bis 8 Jahren. Zehn Welten enthalten 54 Themenplätze. Die App funktioniert ohne Werbung und Onlinekonto.

## Auf dem eigenen Gerät spielen

1. [Projekt als ZIP herunterladen](https://github.com/morrismarvel777-blip/Lernapp_BLJ/archive/refs/heads/main.zip) und entpacken.
2. **spiel.html** im Browser öffnen. Diese Einzeldatei enthält Bilder, Schrift, Stimmen und Spiele.
3. Beim ersten Start als erwachsene Person Benutzername und vierstellige PIN wählen. Danach einen Rufnamen und das Geburtsdatum des Kindes eingeben. Über das Schloss lassen sich weitere Profile anlegen.
4. **Abenteuer starten** antippen und die eigene Figur wählen. Für eine erste Runde eignen sich Zahlenland → Enten zählen und Buchstabenwald → Nachfahren.

Die [Kurzanleitung](Anleitung.txt) beschreibt die Übernahme älterer Spielstände, die Installation und die Einstellungen.

## Neu in dieser Version

- Im Buchstabenwald raschelt beim Nachfahren ein Bleistift. Die Lautstärke folgt der Bewegung. Unter **Ton und Stimme → Klänge** lässt sich das Geräusch ausschalten.
- Beim Nachsprechen hören die Kinder ein Wort, sprechen es nach und wählen ein Bild. Es gibt keine Mikrofonaufnahme oder Bewertung der Aussprache.
- Im Alltagsdorf lässt sich das Binden einer Schleife Schritt für Schritt üben. Im Zahlenland können Kinder Formen in passende Umrisse ziehen oder antippen.
- Offene Aufgaben werden mit **!** markiert. Drei Fehler bedeuten **↻** in Rot. Ein Erfolg nach einem oder zwei Fehlern ergibt **✓** in Orange. Eine fehlerfreie Wiederholung entfernt den Eintrag. Unter **Weiterüben** auf der Karte stehen offene und markierte Aufgaben.
- Im Baumhaus können Kinder ihre Figur anziehen und ihren Begleiter wählen. Die Sterne schalten weitere Belohnungen frei.
- Geburtstag und Erfolge beeinflussen die Lernstufe. Ein laufendes Spiel behält seine ursprüngliche Aufgabe. Drei fehlerfreie Runden erhöhen die Stufe, zwei schwierige Runden senken sie.

## Audio und Bilder

Kerstin und Thorsten lesen die Aufgaben mit wählbarem Tempo vor. Die Sprechblase erscheint während der Wiedergabe. Die Sprachclips wurden vorab mit Piper erstellt. Die [Modellbeschreibung für Kerstin](https://huggingface.co/rhasspy/piper-voices/blob/main/de/de_DE/kerstin/medium/MODEL_CARD) und die [Modellbeschreibung für Thorsten](https://huggingface.co/rhasspy/piper-voices/blob/main/de/de_DE/thorsten/medium/MODEL_CARD) dokumentieren die Herkunft. Die App versendet keine Profildaten an Sprachdienste.

Die SVG-Dateien für Landschaft, Karten, Begleiter und Spielmotive wurden vorab mit Codex erstellt. Die App lädt alle Ressourcen lokal. Für die Schrift Fredoka gilt die [SIL Open Font License](Fredoka-Lizenz.txt).

Die optionale dritte Stimme **Tibble Tink – Quirky & Zippy** ist vorbereitet. Sie erscheint erst nach dem Import aller freigegebenen Clips. Mit lokal gesetztem `ELEVENLABS_API_KEY` und Zugriff auf die gewünschte Stimme erzeugt `node tibble.cjs preview ../Tibble-Tink.mp3` genau eine Hörprobe über die [ElevenLabs-API](https://elevenlabs.io/docs/api-reference/text-to-speech/convert/). Das kann Guthaben verbrauchen. `node tibble.cjs list` gibt die Textliste lokal aus. `node tibble.cjs pack <Ordner>` prüft und übernimmt vorbereitete MP3-Dateien mit den Schlüsseln als Dateinamen. Vor Veröffentlichung die Nutzungsrechte prüfen. Der Schlüssel gehört ausschliesslich in die lokale Umgebung.

## Entwicklung und Betrieb

Node.js ab 20 genügt für den lokalen Server und die Tests. Es gibt keine Laufzeitabhängigkeiten.

```sh
npm run build
npm test
npm start
```

Der Build erzeugt die Einzeldatei und eine versionierte Offline-Liste für den Service Worker. Vor jedem Commit die Tests ausführen. Beim Entwickeln über [localhost](http://127.0.0.1:4173/) öffnen. Im Hostingbetrieb setzt die Plattform `PORT`. Dann lauscht der Server auf `0.0.0.0`. Der Pfad `/health` liefert HTTP 200 und `OK`. Für das Tablet die endgültige HTTPS-Adresse verwenden und die App zum Startbildschirm hinzufügen. Installierbarkeit und Offline-Neustart auf der Zielhardware prüfen.

Kontrolle nach einer Veröffentlichung durch die Plattformentwicklung — Prozessstart im Log, Erreichbarkeit von `/health`, HTTP-Fehler und Speicherauslastung prüfen. Fehlermeldungen ohne Kinder- oder Zugangsdaten dokumentieren.

## Projektunterlagen

[Projektstand und Businessplan](Projektstand.md) · [Tabletprotokoll](Tabletprotokoll.md) · [Plakat, Kurzfilm und Posts](Werbematerial.md)
