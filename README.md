# Lernland

Deutschsprachiges Lernspiel für Kinder von 3 bis 8 Jahren. Zehn Welten enthalten 54 Themenplätze. Die App funktioniert ohne Werbung und Onlinekonto.

## Auf dem eigenen Gerät spielen

1. [Projekt als ZIP herunterladen](https://github.com/morrismarvel777-blip/Lernapp_BLJ/archive/refs/heads/main.zip) und entpacken.
2. Die bereitgestellte Webseite öffnen. Für den Offline-Betrieb mit Kerstin und Thorsten genügt die Datei **spiel.html**.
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

Die SVG-Dateien für Landschaft, Karten, Begleiter und Spielmotive wurden vorab mit Codex erstellt. Bilder und Schrift lädt die App lokal. Für die Schrift Fredoka gilt die [SIL Open Font License](Fredoka-Lizenz.txt).

### Tibble Tink auf der Webseite

Nach der Profilauswahl unter **Ton und Stimme → Tibble Tink** auf den Fuchs tippen. Die Hörprobe startet direkt. Die App speichert die neue Stimme beim Start der Wiedergabe. Im Erwachsenenbereich die Auswahl mit «Speichern & spielen» bestätigen. Ein Dateiimport entfällt. Kerstin und Thorsten stehen auch ohne Internet zur Verfügung.

#### Bereitstellung für alle Geräte

1. Den Node-Server mit `npm start` betreiben. In den privaten Servervariablen `ELEVENLABS_API_KEY` setzen und den Dienst neu starten. Das Konto benötigt Zugriff auf **Tibble Tink – Quirky & Zippy** und Berechtigungen zum Lesen der Stimmen, zum Abrufen des Guthabens und für Text-to-Speech. Die automatische Suche kann bei mehreren Treffern mit der optionalen Variable `TIBBLE_VOICE_ID` präzisiert werden. Der Server prüft dabei den Stimmennamen. [ElevenLabs-Authentifizierung](https://elevenlabs.io/docs/api-reference/authentication)
2. Zusatzabrechnung deaktivieren. Der Server prüft vor einer neuen Aufnahme den [Guthabenstatus](https://elevenlabs.io/docs/api-reference/user/subscription/get) und stoppt bei möglicher Zusatzabrechnung, unklarem Status oder unzureichendem Kontingent. Für die öffentliche Seite ein eigenes Ausgabelimit für den Schlüssel setzen. Auch die Hörprobe kann Credits verbrauchen.
3. Für einen dauerhaften Zwischenspeicher `TIBBLE_CACHE_DIR` auf einen beschreibbaren, persistenten Ordner setzen. Ohne diese Variable wird `.tibble-cache` im Projektverzeichnis verwendet. Geht dieser Ordner bei einer neuen Bereitstellung verloren, müssen Aufnahmen erneut erzeugt werden. Die Zusammenführung paralleler Anfragen gilt innerhalb eines Serverprozesses.
4. Unter `/api/tibble/status` zeigt `enabled` an, ob ein Schlüssel konfiguriert ist. Die Hörprobe in der App prüft den tatsächlichen Zugriff. Fehlt der Zugang, bleibt die Auswahl gesperrt.

Der Browser sendet nur den Bezeichner eines der 434 festen Lerntexte. Der Server prüft diesen Bezeichner, ruft beim ersten Abspielen die [ElevenLabs-Sprachausgabe](https://elevenlabs.io/docs/api-reference/text-to-speech/convert/) mit dem zugehörigen deutschen Satz auf und speichert das Ergebnis. Gleiche Sätze nutzen dieselbe MP3-Datei. Es gibt keine Schnittstelle für freie Texte. Namen, Geburtstage, PINs und Spielstände werden nicht an ElevenLabs gesendet. Der Schlüssel bleibt auf dem Server.

#### Auf Windows ausprobieren

Mit installiertem Node.js ab 20 **Tibble-Tink.cmd** starten. Der Starter liest die lokale Variable oder fragt den Schlüssel verdeckt für diesen Start ab. Das Fenster offen lassen und [die lokale Webseite](http://127.0.0.1:4181/) verwenden. Die Einzeldatei hat einen getrennten Spielstand. Frühere lokal gespeicherte Stimmen bleiben nutzbar.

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
