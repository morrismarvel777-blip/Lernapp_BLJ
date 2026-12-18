# Lernland · Projektstand und korrigierte Planannahmen

## Produkt und Umsetzung

Der Prototyp für Kinder von 3 bis 8 Jahren bietet zehn Welten mit 57 Themenplätzen. Die Reihenfolge bestimmen die Kinder selbst. Bei der ersten Nutzung richtet eine erwachsene Person den Zugang und das erste Kinderprofil ein. Beim nächsten Start genügt die Auswahl des Profils. Das Geburtsdatum steuert die Einstiegsstufe. Eine Übungsserie verändert die Stufe pro Thema. Sterne, angefangene Aufgaben, Einstellungen und Wiederholungen gehören zum jeweiligen Profil.

Zu den Spielen gehören ein Eisstand, die Tierfütterung und drei Instrumente. Die bisherigen lokalen Aufnahmen liefern auch hier die passenden allgemeinen Hinweise. Die Instrumente und zehn Hintergrundmelodien erzeugt der Browser mit Web Audio. Möbelpositionen, Design und Musikschalter werden pro Profil gespeichert. Sechs Medaillen leiten sich aus dem Lernfortschritt ab.

Im geschützten Bereich zeigt eine Tabelle die Spielzeit und die gelösten Aufgaben der letzten sieben lokalen Kalendertage. Dauer, abgeschlossene Runden, Erfolge und Erfolge beim ersten Versuch werden täglich pro Kind zusammengezählt. Es gibt keine rückwirkend geschätzten Rundenzahlen.

Die App speichert mit localStorage im Browser. Wer das Gerät, die Adresse oder das Browserprofil wechselt, beginnt mit einem eigenen Datenbestand. Die lokale Kindersperre begrenzt den Zugang zur Bedienoberfläche. Die App bietet keine zentrale Wiederherstellung, keine Datenbank und keine Geräte-Synchronisation.

Mit Codex wurden Figuren, Spielkarten, Kartenansichten und Landschaften vorab als SVG-Dateien gestaltet. Beim Spielen fallen keine Anfragen an eine Bild-API an. Interaktive Elemente wie Kleidung, Ziffern, der Spielstand und die Uhr werden im Browser zusammengesetzt. Einige Symbole verwenden die Emojis des Geräts. Schrift und die Stimmen Fips, Kerstin und Thorsten sind lokal verfügbar. Fips reagiert auf Eingaben und den Fortschritt einer Aufgabe mit passenden vorab erzeugten Ansagen. Ein freier Chat und die Aufnahme von Kinderstimmen sind nicht vorgesehen.

Das Spiel ist werbefrei. Das [Plakat](Plakat-A4.png), der [Kurzfilm](Lernland-Video.mp4) und die [Beiträge](Werbematerial.md) gehören zur Projektkommunikation. Der QR-Code verweist auf den öffentlichen Projektordner bei GitHub.

## Aufgaben im Projekt

| Rolle | Verantwortung | Nachweis |
|---|---|---|
| Entwicklung digitales Business | Produktanforderungen, Planannahmen und Abnahme | Projektstand und [Tabletprotokoll](Tabletprotokoll.md) |
| Applikationsentwicklung | Bedienung, Spielregeln, Fortschritt, Sprache und Offline-Datei | Quellcode und Tests |
| Plattformentwicklung | HTTPS-Betrieb, Aktualisierungen und Überwachung | Separat durch den zuständigen Kollegen auf Railway |
| Mediamatik | Erscheinungsbild und Werbematerial | Plakat, Kurzfilm und zwei Posts |

Die Anzahl der Mitarbeitenden wird aus der tatsächlichen Teamliste übernommen, sobald diese vorliegt. Die verschiedenen Besetzungszahlen im Entwurf sind dafür keine verlässliche Grundlage.

## Markt und Vertrieb

Familien, Kitas und Schulen sind die geplanten Zielgruppen. Als Vergleichspunkte eignen sich die Breite der Themen, die Nutzung ohne Lesekenntnisse und die Möglichkeit, mit mehreren Kindern ein Tablet zu teilen.

- [ANTON](https://apps.apple.com/de/app/anton-lernen-schule/id1180554775) nennt auch die Vorschule. Nutzerzahlen lassen sich erst bei gleicher Region, gleichem Zeitraum und gleicher Messgrösse vergleichen.
- Bei [EDURINO](https://www.edurino.com/collections/alle-produkte?q=starterset) sind Startersets mit Figur und Stift ein Anhaltspunkt für den Produktvergleich. Einen Preisvergleich erst mit konkretem Produkt, Land, Währung und Erhebungsdatum veröffentlichen.
- Eine Wachstumsrate von 15 Prozent, saisonale Spitzen, Reichweite in Millionenhöhe und ein Alleinstellungsmerkmal bleiben Hypothesen. Für Lernland sind Einstiegsaufgaben, freiwillige Wiederholung und Weiterempfehlung unmittelbar überprüfbar. Ergebnisse werden im Tabletprotokoll getrennt von den technischen Tests erfasst.

Der geplante Einmalkauf von 9.90 CHF pro Tablet für Familien und Einrichtungen ist ein Preistest. Der kostenlose Prototyp enthält weder Bezahlfunktion noch Lizenzkontrolle. Ein späteres Verkaufsangebot erfordert eine eigene Entscheidung zu Vertrieb, Nutzungsrechten und Support.

### Marketingbudget im ersten Jahr

| Geplante Ausgabe | CHF |
|---|---:|
| Anzeigen für Erwachsene | 2’500 |
| Druck und Versand | 800 |
| Website, Suche und Inhalte | 1’200 |
| **Summe** | **4’500** |

Bei 9.90 CHF pro Verkauf ergeben 455 Verkäufe 4’504.50 CHF Bruttoumsatz. Das deckt rechnerisch nur das geplante Marketingbudget vor Abzügen ab. Beispielwerte für eine Absatzplanung sind 250 Verkäufe mit 2’475 CHF Umsatz oder 750 Verkäufe mit 7’425 CHF. Eine Kostendeckung für den Gesamtbetrieb ist offen. Zu erheben sind Entwicklung, Plattform, Support, Sprachproduktion, Vertriebskosten je Verkauf, Abgaben und Rückerstattungen. Die Rechnung lautet jährliche Fixkosten geteilt durch den Nettoerlös abzüglich der variablen Kosten je Verkauf, aufgerundet auf ganze Verkäufe.

Die Ziele von 5’000 Followern, 1’500 Website-Klicks im ersten Jahr, 3’000 monatlichen Websitebesuchen und 300 Downloads über 100 Einrichtungen sind Planwerte. Zur Auswertung genügen aggregierte Zahlen der jeweiligen Kanäle. Im Kinderspiel gibt es keine Werbe- oder Trackingbibliothek.

## Technische Abnahme

- Die automatischen Tests decken Alterswechsel, Lernstufen, Wiederaufnahme, Fehlversuche, Sprachzuordnung, Bildpaket, Bleistift und die Offline-Wiedergabe samt Spieltipps und Profilwechsel ab. Mit `npm test` wiederholen.
- Vor der Erweiterung um drei Spiele prüfte eine lokale Simulation die Übernahme eines alten Spielstands, ein zweites Profil, die Wiederholung und die Anzeige aller 54 Themen. Der Browsercheck umfasste die Karte, das Alltagsdorf, die Schleife und den Kleider-Editor in simulierten Tabletgrössen.
- Noch offen sind der Betrieb unter der endgültigen Adresse, das Installieren und Offline-Starten auf echter Hardware und die Beobachtung von mindestens fünf Personen.

