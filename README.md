# Lernland

Deutschsprachiges Lernspiel für Kinder von 3 bis 8 Jahren. Zehn Welten enthalten 57 Themenplätze. Die App funktioniert ohne Werbung und Onlinekonto.

## [Direkt ausprobieren](https://htmlpreview.github.io/?https://github.com/morrismarvel777-blip/Lernapp_BLJ/blob/main/vorschau.html)

Die Vorschau startet die aktuelle Einzeldatei mit einem Gastprofil und 50 Probesternen. Sie lädt über HTML Preview und GitHub, benötigt eine Internetverbindung und speichert keine Eingaben. Zum Testen der Möbel das Baumhaus öffnen. Auf einem eigenen Webserver genügt die Adresse `/vorschau.html`.

## Neue Aufgaben

[Roboterwald](https://htmlpreview.github.io/?https://github.com/morrismarvel777-blip/Lernapp_BLJ/blob/main/vorschau.html#robot) · [Roboter bauen](https://htmlpreview.github.io/?https://github.com/morrismarvel777-blip/Lernapp_BLJ/blob/main/vorschau.html#build) · [Raketenstart](https://htmlpreview.github.io/?https://github.com/morrismarvel777-blip/Lernapp_BLJ/blob/main/vorschau.html#launch) · [Bilderpuzzle](https://htmlpreview.github.io/?https://github.com/morrismarvel777-blip/Lernapp_BLJ/blob/main/vorschau.html#puzzle) · [Kiosk](https://htmlpreview.github.io/?https://github.com/morrismarvel777-blip/Lernapp_BLJ/blob/main/vorschau.html#money)

- In der Erfinderwerkstatt führen 36 Waldkarten mit jeweils acht Ausrichtungen zum Stern. Jede Strecke enthält einen Umweg und mindestens eine Sackgasse. Die drei Stufen verwenden Raster mit 5 × 5, 6 × 6 und 7 × 7 Feldern. Steuere mit Pfeiltasten, den Tasten im Spiel oder durch Antippen freier Nachbarfelder. Du kannst den Weg auch vom Roboter aus mit dem Finger nachfahren. Ein Tipp zeigt einen sinnvollen nächsten Schritt. Der gebogene Pfeil führt ein Feld zurück.
- Beim Roboterbau zeigt der Bauplan die passenden Teile. Die Rakete startet nach einem Countdown von 3, 5 oder 8.
- Am Rätselberg lassen sich Teile von vier Puzzlebildern ziehen und tauschen. Bei den Suchbildern ändern sich Details wie Punkte oder Blütenblätter. Die Muster enthalten auch wiederholte Früchte.
- Im Zahlenland ordnen Kinder Zahlen mit Lücken. Am Kiosk ist jede Münze nur einmal verfügbar. Durch Antippen einer gelegten Münze lässt sich die Auswahl korrigieren. Im Alltagsdorf werden eingepackte Waren auf dem Zettel abgehakt.

## Memory

[Bilder-Memory ausprobieren](https://htmlpreview.github.io/?https://github.com/morrismarvel777-blip/Lernapp_BLJ/blob/main/vorschau.html#memory) · [Tier-Memory ausprobieren](https://htmlpreview.github.io/?https://github.com/morrismarvel777-blip/Lernapp_BLJ/blob/main/vorschau.html#tier-memory)

Im Rätselberg liegen Bildkarten, im Baumhaus ab fünf Sternen Tierkarten. Die Auswahl oben links startet eine neue Runde mit 2, 3, 4, 6 oder 8 Paaren. Die Pfeiltasten wechseln die Karte, die Eingabetaste oder Leertaste dreht sie um.

Zwei verschiedene Karten ergeben einen Zug. Fehlpaare beenden das Memory nicht. «Spicken» deckt die Karten einmal pro Runde kurz auf. Auch mit Hilfe gibt es einen Stern für die abgeschlossene Runde. Bestwerte zählen nur ohne Spicken und werden je Profil, Kartensatz und Grösse getrennt geführt. Die Wochenübersicht zählt eine Runde ohne Fehlpaar und ohne Spicken als direkt gelöst.

## Lernland als App installieren

Öffne die [Installationsseite](https://lernappblj-production.up.railway.app/lernland.html#installieren) auf dem gewünschten Gerät in einem normalen Browser. Für ein anderes Hosting gilt der Pfad `/lernland.html#installieren` auf der eigenen HTTPS-Adresse.

- **Android und Computer** – «App installieren» anklicken und die Anfrage des Browsers bestätigen. Wenn keine Anfrage erscheint, hilft «So geht’s» beim Installieren über das Browsermenü.
- **iPhone und iPad** – In Safari auf «Teilen» tippen und «Zu Home-Bildschirm hinzufügen» wählen. Falls angeboten, «Als Web-App öffnen» aktivieren und «Hinzufügen» wählen.

Öffne das Spiel über das Fuchs-Symbol zunächst mit Internet. Der Browser legt das Spiel, die Bilder und die Stimmen lokal ab (rund 23 MB). Das Symbol führt direkt ins Spiel. Teste den Offline-Start nach dem Laden im Flugmodus. Bei gelöschten Websitedaten muss der Browser die Inhalte neu laden.

In der GitHub-Vorschau und in einer heruntergeladenen Landingpage führt «Zur Installation» zur gehosteten Seite. Die Gastvorschau speichert keinen Spielstand. Für lokale Tests steht nach `npm start` die [Installationsseite auf localhost](http://127.0.0.1:4173/lernland.html#installieren) bereit.

## Auf dem eigenen Gerät spielen

1. [Nur das Spiel herunterladen](https://github.com/morrismarvel777-blip/Lernapp_BLJ/raw/refs/heads/main/spiel.html) oder [Projekt als ZIP herunterladen](https://github.com/morrismarvel777-blip/Lernapp_BLJ/archive/refs/heads/main.zip) und entpacken.
2. **spiel.html** im Browser öffnen. Alle Bilder und drei Stimmen sind eingebettet. Zum Spielen reicht diese Datei.
3. Beim ersten Start als erwachsene Person Benutzername und vierstellige PIN wählen. Danach einen Rufnamen und das Geburtsdatum des Kindes eingeben. Über das Schloss lassen sich weitere Profile anlegen.
4. **Abenteuer starten** antippen und die eigene Figur wählen. Für eine erste Runde eignen sich Zahlenland → Enten zählen und Buchstabenwald → Nachfahren.

Bei der ersten Einrichtung brauchst du keine bisherige PIN. Wenn auf dem Gerät noch ein älterer Spielstand mit der damaligen Standard-PIN liegt, kannst du direkt eine eigene PIN wählen. Nur eine früher individuell geänderte PIN muss einmal bestätigt werden. Die [Kurzanleitung](Anleitung.txt) beschreibt die Übernahme älterer Spielstände, die Installation und die Einstellungen.

## Neu in dieser Version

- **Alltagsdorf → Eis verkaufen**. Lies die Bestellung von links nach rechts, wähle die passenden Kugeln aus und tippe auf «Verkaufen».
- **Entdeckerwald → Tiere füttern**. Wähle für jedes Tier das Futter per Antippen oder Ziehen aus.
- **Kreativinsel → Instrumente**. Klavier, Trommel und Xylophon bieten freies Spiel und kurze Tonfolgen zum Nachspielen. Sterne gibt es für gelöste Aufgaben.
- **Baumhaus → Möbel und Design**. Fünf Möbel und vier weitere Zimmerstile sind sofort verfügbar. Die Einrichtung bleibt je Profil gespeichert.
- **Sternenzähler → Medaillen**. Sechs Auszeichnungen berücksichtigen auch bisherige Spielergebnisse.
- **Schloss → Die letzten 7 Tage**. Die Übersicht zeigt aktive Spielzeit, abgeschlossene und gelöste Runden sowie die Anzahl der direkt gelösten Aufgaben. Die tägliche Aufschlüsselung der Runden beginnt mit dieser Version.
- Wolken, Schmetterlinge, Enten und ein fliegender Belohnungsstern beleben das Spiel. Bei reduzierter Bewegung entfallen die neuen Bewegungsanimationen. Fips bewegt beim Sprechen den Mund zur lokalen Tonspur.
- Die zehn Welten haben eigene Melodien. Unter **Ton und Stimme** lassen sich Musik, Klänge und Vorlesen unabhängig schalten. Während der Instrumenten- und Melodieaufgaben pausiert die Hintergrundmusik.

## Stimmen und Zeichenklänge

- **Fips** ist die neue Fuchsstimme. Schon bei der ersten Einrichtung lässt sich die Stimme mit **Fips anhören** ausprobieren. Auf dem Startbildschirm begrüsst dich dein Begleiter, wenn du ihn antippst.
- Im Buchstabenwald raschelt beim Nachfahren ein Bleistift. Die Lautstärke folgt der Bewegung. Unter **Ton und Stimme → Klänge** lässt sich das Geräusch ausschalten.
- Beim Nachsprechen hören die Kinder ein Wort, sprechen es nach und wählen ein Bild. Es gibt keine Mikrofonaufnahme oder Bewertung der Aussprache.
- Im Alltagsdorf lässt sich das Binden einer Schleife Schritt für Schritt üben. Im Zahlenland können Kinder Formen in passende Umrisse ziehen oder antippen.
- Offene Aufgaben werden mit **!** markiert. Ausser beim Memory bedeuten drei Fehler **↻** in Rot. Ein Erfolg nach einem oder zwei Fehlern ergibt **✓** in Orange. Eine fehlerfreie Wiederholung entfernt den Eintrag. Unter **Weiterüben** auf der Karte stehen offene und markierte Aufgaben.
- Geburtstag und Erfolge beeinflussen die Lernstufe. Ein laufendes Spiel behält seine ursprüngliche Aufgabe. Drei fehlerfreie Runden erhöhen die Stufe, zwei schwierige Runden senken sie.

### Mein Baumhaus

Im Baumhaus können Kinder die Figur umziehen, ihr Tier wählen und zwölf Belohnungen sammeln. Ein Tipp auf ein Schloss zeigt eine Vorschau im eigenen Zimmer. Bereits freigeschaltete Stücke bleiben bei der Umstellung erhalten. Es werden keine Sterne abgezogen.

| Sterne | Belohnung | Sterne | Belohnung |
| ---: | --- | ---: | --- |
| 3 | Sonnenblume | 22 | Globus |
| 6 | Zimmerpflanze | 26 | Laterne |
| 9 | Schleife | 31 | Roller |
| 12 | Teddy | 36 | Krone |
| 15 | Ballon | 42 | Federhut |
| 18 | Zylinder | 50 | Schatztruhe |

Ziehe Möbel und Deko mit Maus oder Finger an ihren Platz. Mit der Tastatur wählst du einen Gegenstand über Tab und bewegst ihn mit den Pfeiltasten. Ein Tipp auf Laterne, Globus und Truhe löst eine Aktion aus. Zum Wegräumen die zugehörige Karte erneut antippen. Hüte hängen an der Leiste und lassen sich direkt dort aufsetzen. Zum Abnehmen auf das Tier tippen. Das eigene Bild lässt sich im Rahmen vergrössern. Das Tier-Memory bleibt ab fünf Sternen verfügbar.


## Audio und Bilder

Fips, Kerstin und Thorsten lesen die Aufgaben mit wählbarem Tempo vor. Die Sprechblase erscheint während der Wiedergabe. Die Sprachclips wurden vorab mit Piper erstellt. Die [Modellbeschreibung für Kerstin](https://huggingface.co/rhasspy/piper-voices/blob/main/de/de_DE/kerstin/medium/MODEL_CARD) und die [Modellbeschreibung für Thorsten](https://huggingface.co/rhasspy/piper-voices/blob/main/de/de_DE/thorsten/medium/MODEL_CARD) dokumentieren die Herkunft. Die App versendet keine Profildaten an Sprachdienste.

Die SVG-Dateien für Landschaft, Karten, Begleiter und Spielmotive wurden vorab mit Codex erstellt. Bilder und Schrift lädt die App lokal. Für die Schrift Fredoka gilt die [SIL Open Font License](Fredoka-Lizenz.txt).

### Mit Fips spielen

Tippe im Spiel auf das Tier mit dem Fragezeichen, um einen Tipp zu hören. Der Lautsprecher rechts neben der Aufgabe wiederholt die Frage. Beim Entenzählen hilft Fips zuerst beim Antippen. Sind alle Enten gezählt, fragt er nach der letzten Zahl. Bei der Schleife erklärt er den aktuellen Schritt.

Die neue Figur hat 488 vorab erzeugte Aufnahmen mit eigenen Begrüssungen und Tipps. Als Grundlage dient das lokale Piper-Modell Kerstin mit angepasster Tonhöhe, Satzmelodie und Sprechgeschwindigkeit. Die App wählt passend zum Spielstand einen Clip aus **fips.js** aus. Die Wiedergabe funktioniert ohne Internet, Mikrofon und Zugang zu einem Sprachdienst.

Neue Profile und das zuletzt aktive Profil starten mit Fips. Bei einer bisherigen Stummschaltung bleibt das Vorlesen aus. Vor der Profilauswahl spielt **Fips hören** auf Wunsch die Hörprobe ab, ohne die Einstellungen zu ändern. Über **Ton und Stimme** lassen sich Fips, Kerstin oder Thorsten und das Tempo pro Profil einstellen. Ein Tipp auf die Stimme startet eine Hörprobe. Im Erwachsenenbereich mit **Speichern & spielen** bestätigen.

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
