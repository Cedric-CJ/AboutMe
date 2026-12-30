# Projektideen für SpecialCode

Diese Vorschläge sind für dein Portfolio gedacht. Alle Demos lassen sich mit erfundenen Aufträgen, Preisen und Kontaktdaten vorführen. Keine der Ideen ist bereits als Kundenprojekt veröffentlicht.

## 1. Sechs Rohre bestellt, sieben bestätigt

**Umgesetzt am 18. Dezember 2026 als [interaktive Bestellprüfung](https://specialcode.de/bestellpruefung).** Ein Besucher sieht eine Bestellung und die Bestätigung daneben. Er kann die Menge, den Preis oder die Norm ändern und sieht, wie sich das auf die Prüfung auswirkt.

* Zeige die sechs bestellten und sieben bestätigten Rohre. Hebe nur die abweichenden Werte hervor. Gib den Originaltext der Bestätigung und das Ergebnis der Auswertung getrennt aus.
* Biete als zweiten Versuch den tatsächlichen Fehlerfall deiner Arbeit an. Das Modell hat zweimal null zurückgegeben. Erkläre an dieser Stelle den Unterschied zwischen einem fehlenden Wert und dem Preis null.
* Lass den Besucher „Rückfrage vorbereiten“ wählen. Zeige den Entwurf und protokolliere die Entscheidung lokal. Die Demo verschickt keine Bestellung.
* Trenne im Quellcode die fachlichen Regeln von der Vue-Oberfläche. Teste übereinstimmende Angaben, Abweichungen und unklare Antworten. Eine kleine Sammlung gespeicherter Testläufe reicht für die erste Version.

**Was der Betrieb sieht.** Die zuständige Person erkennt auf einen Blick, was sie nachprüfen muss. Du zeigst an einem echten Ergebnis deiner Arbeit, warum eine Freigabe sinnvoll ist. Der gesamte Ablauf lässt sich in einer Minute vorführen.

## 2. Zwei Angebote, ein Stückpreis

Zwei Betriebe nennen je zehn Euro pro Teil. Einer liefert günstiger, der andere hat eine günstigere Entladung. Lass Besucher Menge, Lieferkosten und Zusatzkosten ändern. Ergänze einen Mengenrabatt, damit die Auswahl bei einer bestimmten Bestellmenge umspringt.

Für die erste Version reichen zwei vorbereitete Angebote und ein lokaler CSV-Import. Weise Beträge in Cent aus, trenne Netto- und Bruttopreise und markiere fehlende Kosten als offen. Zeige in einer kleinen Tabelle, welche Position den Ausschlag gibt. Eine spätere Erweiterung wäre ein Vergleich über mehrere Stücklistenpositionen.

**Abgrenzung zu Projekt 1.** Hier geht es um die Entscheidung vor dem Kauf. Bei der Bestätigungsprüfung geht es um die Einhaltung der Bestellung. Beide Demos können später in derselben Fallstudie stehen.

## 3. Vom Aufmaß zur vollständigen Anfrage

Eine kleine Metallbauwerkstatt bekommt eine Anfrage für ein Geländer. Der Kunde hat ein Foto geschickt, aber die Maße oder die Art der Befestigung fehlen. Ein kurzes Formular führt durch die Angaben und erzeugt eine vollständige Zusammenfassung für den Betrieb.

Baue zuerst ein einziges Beispiel mit Skizze, Pflichtfeldern und einer druckbaren Übersicht. Simuliere dann die Übernahme in eine Auftragsliste und den Entwurf einer Rückfrage über n8n. Als Nachweis eignen sich zwei Beispieldurchläufe, bei denen du zeigst, welche Angaben der Mitarbeiter sonst erneut abtippen müsste. Ein reales Einsparversprechen braucht Messwerte.

## 4. Kann ich mein Backup wiederherstellen?

Nutze dein Heimnetz als technische Fallstudie. Ein Besucher wählt eine versehentlich gelöschte Datei, eine überschriebene Version oder ein ausgefallenes Laufwerk. Das Schaubild zeigt, wann Papierkorb, Spiegelung oder Kopia helfen.

Erstelle für die Demo ein kleines Testarchiv mit drei Versionen. Stelle eine Version in einem getrennten Ordner wieder her und vergleiche die Prüfsumme mit der Originaldatei. Zeige Datum, Dauer und Ergebnis dieses Testlaufs. Verwende nur eine anonymisierte Beispieldatei. Dein privates NAS bleibt getrennt.

## 5. Wann lohnt sich eine Automatisierung?

Baue einen Rechner für ein Erstgespräch. Der Besucher trägt Vorgänge pro Woche, Bearbeitungszeit, Anteil der Sonderfälle und Aufwand für Einrichtung und Pflege ein. Zeige, ab wann die eingesparte Zeit den laufenden Aufwand übersteigt.

Lass den Betrieb zwei Annahmen vergleichen. Was ändert sich, wenn jede dritte Bestellung eine Rückfrage auslöst? Was passiert, wenn der Lieferant regelmäßig sein Dateiformat ändert? Rechne vollständig im Browser und ermögliche eine druckbare Zusammenfassung. Kennzeichne das Ergebnis als Schätzung und erläutere alle Annahmen.

## Empfohlene Reihenfolge

Zuerst die Bestätigungsprüfung, dann das Aufmaßformular und anschließend den Wiederherstellungstest. Damit deckst du Prozessanalyse, eine bedienbare Website und den Betrieb eigener IT ab. Für jedes Projekt reichen eine kurze Ausgangslage, eine funktionierende Demo, ein nachvollziehbarer Grenzfall und ein Link zum Quellcode.

## Umgesetzte saisonale Ergänzungen

| Saison | Eine dezente Ergänzung | Eine freiwillige Interaktion |
| --- | --- | --- |
| Weihnachten | Eine Lichterkette entlang der Trennlinie im Footer | Beim Öffnen eines Beitrags leuchtet kurz ein Stern neben dem Titel auf. |
| Halloween | Eine kleine Mondsichel am Rand der Projektübersicht und ein Spinnennetz in der oberen Ecke des Menüs | Die Fledermäuse ziehen sich beim Öffnen des Menüs aus dem sichtbaren Bereich zurück. |
| Ostern | Eine schmale Wiese mit Krokussen entlang des unteren Seitenrands im Footer | Drei versteckte Eier in den Projekten lassen sich per Klick oder Tastatur finden. Der Zähler bleibt nur bis zum Verlassen der Seite erhalten. |

Die Einstellung „Saisonale Motive“ schaltet alle Ergänzungen ab. Die [lokale Vorschau](Vorschau/index.html) zeigt die Motive und verlinkt auf die interaktiven Varianten im Entwicklungsserver.
