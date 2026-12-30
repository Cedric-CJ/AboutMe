# Specialcode.de weiterentwickeln

Stand vom 17. Dezember 2026. Diese Datei beschreibt die vier Vorschläge für die Vue-Website. Die Ergebnisse der bisherigen lokalen Sicherheitsprüfung stehen im [Prüfbericht](PRUEFBERICHT.md). Alle Pfade mit `src/`, `public/` und `test/` beziehen sich auf [httpdocs/frontend](httpdocs/frontend).

| Vorhaben | Ziel | Stand |
| --- | --- | --- |
| [1. Projekte](#1-projekte) | Den eigenen Beitrag und das Ergebnis eines Projekts nachvollziehbar zeigen | Vorschlag |
| [2. Blog und Linkvorschauen](#2-blog-und-linkvorschauen) | Jeden Beitrag unter einer eigenen Adresse öffnen und teilen | Vorschlag |
| [3. Automatische Prüfungen](#3-automatische-prüfungen) | Fehler vor der Veröffentlichung erkennen | Vorschlag |
| [4. Fotogalerie](#4-fotogalerie) | Daten sparen und Fotos in den bestehenden acht Varianten bequem betrachten | Umsetzung in diesem Arbeitsstand |

## 1. Projekte

### Was sich für Besucher ändern soll

Ein Besucher sieht im Projektüberblick auf einen Blick, welches Problem gelöst wurde. Ein Klick auf „Projekt ansehen“ führt zu einer kurzen Fallstudie. Dort kann er den eigenen Beitrag von Cedric, die wichtigsten Entscheidungen und das Ergebnis nachvollziehen. Demo und Quellcode bleiben direkt erreichbar. Die Seite bleibt ein Portfolio ohne neues Leistungsangebot.

### Schritt 1 – Die vorhandenen Inhalte zusammenführen

In [Home.vue](httpdocs/frontend/src/pages/Home.vue) stehen ausgewählte Projekte. [Projects.vue](httpdocs/frontend/src/pages/Projects.vue) verwaltet zusätzlich eigene Listen und das hervorgehobene Projekt. Zuerst Virtual Pet und MZ24 in beiden Listen abgleichen. Titel, Links, Technologien und Bilder nur einmal pflegen. Die Auswahl auf der Startseite über eine geordnete Liste von IDs steuern.

Als gemeinsame Quelle bietet sich `src/data/projects.js` an. Ein Eintrag sollte folgende Felder haben.

| Feld | Inhalt und Regel |
| --- | --- |
| `id` | Dauerhaft stabiler Schlüssel, beispielsweise `virtual-pet`. Änderungen am Titel ändern den Schlüssel nicht. |
| `title`, `summary` | Je ein deutscher und englischer Text. Die Kurzfassung soll in zwei bis drei Zeilen auf die Karte passen. |
| `role`, `period`, `status` | Eigenanteil, Zeitraum, aktueller Projektstand. Nur belegte Angaben veröffentlichen. |
| `challenge`, `decisions`, `result`, `nextSteps` | Je Sprache eine kurze Beschreibung. Bei Teamprojekten kenntlich machen, woran Cedric gearbeitet hat. |
| `technologies` | Tatsächlich eingesetzte Werkzeuge, in der Reihenfolge ihrer Bedeutung. |
| `media` | Lokaler Bildpfad, Abmessungen, sprachabhängiger Alternativtext, Bildunterschrift und gegebenenfalls Video-Poster. |
| `links` | Optionale HTTPS-Adressen für Demo und öffentliches Repository. Fehlende Ziele ergeben keinen leeren Link. |

Die bestehenden Projekte ohne öffentlichen Link behalten die Kontaktmöglichkeit. Keine internen Kundeninformationen, Zugriffsdaten oder privaten Konten in öffentlich ausgelieferte Projektobjekte schreiben. Für technische Screenshots Testdaten verwenden und auch Tabs, Adressleiste, Benachrichtigungen und Metadaten kontrollieren.

### Schritt 2 – Eine Fallstudie als Vorlage bauen

1. Virtual Pet als ersten Beitrag anlegen. Mit einer konkreten Aufgabe beginnen, beispielsweise wie man ein virtuelles Tier versorgt und den Spielstand wiederfindet. Die tatsächliche Implementierung vor der Beschreibung im Projekt prüfen.
2. Einen Screenshot des wichtigsten Arbeitsschritts auswählen. In der Bildunterschrift erklären, worauf der Leser achten soll. Bei einem zweiten Bild einen anderen Zustand zeigen.
3. Den eigenen Beitrag und gegebenenfalls den Beitrag des Teams benennen. Eine technische Entscheidung mit Ausgangslage, erwogenen Alternativen und nachvollziehbarem Grund erläutern.
4. Das Ergebnis anhand einer reproduzierbaren Beobachtung zeigen. Für Aussagen über eine Beschleunigung denselben Datenbestand, dasselbe Gerät und dieselbe Messmethode verwenden. Ohne Messung reicht eine überprüfbare qualitative Aussage.
5. Mit offenen Punkten, der Demo, dem Repository und dem Rückweg zur Übersicht abschließen. Für MZ24 dieselbe Struktur mit dem tatsächlichen Arbeitsablauf der Website füllen.

### Schritt 3 – Ansicht und Navigation

- Eine gemeinsame Komponente `ProjectCard.vue` für Vorschau und Übersicht anlegen. Die Startseite verwendet die kompakte Darstellung. Auf der Projektseite bleibt Platz für mehr Text.
- In `src/router/index.js` die Detailrouten `/projekte/:id` und `/projects/:id` ergänzen. Nur IDs mit vollständigem Detailinhalt verlinken. Ein unbekannter Schlüssel erhält einen verständlichen Fehler mit Link zur Übersicht.
- In der Detailansicht eine H1, eine kurze Einleitung und klar benannte H2-Abschnitte verwenden. Bei schmalen Geräten Text und Medien untereinander, ab ausreichender Breite nebeneinander anordnen.
- Breite und Höhe von Medien vor dem Laden reservieren. Ein Video erst nach Betätigung starten. Bilder unterhalb des sichtbaren Bereichs verzögert laden.
- Beim Sprachwechsel dieselbe Projekt-ID beibehalten. In `src/router/metadata.js` und `SiteMenu.vue` die Routenparameter mitgeben. Die vorhandene Lösung für statische Routen überträgt diese noch nicht automatisch.
- Nur fertige öffentliche Projektseiten in die Sitemap aufnehmen. Projekte mit „Auf Anfrage“ dürfen weiterhin direkt den Kontakt öffnen.

### Abnahme und Rückweg

Startseite, Projektübersicht und Detailseite auf Deutsch und Englisch aufrufen. Links, Zurück-Navigation, Neuladen einer Detailadresse, Tastaturfokus und lange Titel bei 320 Pixel Breite prüfen. Eine Karte ohne Demo und ein Projekt ohne Screenshot separat testen. Die erste Fallstudie zunächst über eine einzelne Karte veröffentlichen. Bei Problemen deren Detailverweis entfernen und die bestehenden Demo- und GitHub-Links stehen lassen.

## 2. Blog und Linkvorschauen

### Ausgangspunkt

Der Beitrag zum Heimnetz ist über `/blog#heimserver` erreichbar. Der Browser öffnet den passenden Abschnitt. Der Teil hinter dem Doppelkreuz gelangt bei der HTTP-Anfrage nicht zum Server. Für eine eigenständige Vorschau benötigt jeder Artikel einen Pfad, unter dem bereits die erste HTML-Antwort seinen Titel, seine Beschreibung und sein Bild enthält.

### Schritt 1 – Adressen und Daten festlegen

| Heutiger Link | Vorgeschlagene Zieladresse |
| --- | --- |
| `/blog#heimserver` | `/blog/heimserver` |
| `/blog/eng#heimserver` | `/blog/eng/home-server` |
| `/blog#bachelorarbeit` | `/blog/bachelorarbeit` |
| `/blog/eng#bachelorarbeit` | `/blog/eng/bachelors-thesis` |

1. [updates.js](httpdocs/frontend/src/data/updates.js) und die beiden Sprachdateien `BlogsDe.json` und `BlogsEng.json` über eine gemeinsame Lesefunktion zusammenführen. Mit einer stabilen ID pro Thema arbeiten. Lesemarkierungen bleiben damit erhalten.
2. Je Sprachfassung einen eindeutigen URL-Namen, H1, Kurzbeschreibung, Bild, Bildbeschreibung und Textabschnitte führen. Datum und Änderungsdatum nur eintragen, wenn sie bekannt sind. Für technische Datumswerte ISO-Daten verwenden, die Anzeige sprachabhängig formatieren.
3. Die Pfade `eng` und `de` für bestehende Sprachrouten reservieren. Beim Build doppelte Pfade, fehlende Übersetzungen, fehlende Bilder und ungültige Verweise melden.
4. Die bisherige Übersicht weiter anbieten. Die Überschrift oder ein eindeutig beschrifteter Link führt zum Beitrag. Alte Hash-Links anhand einer festen Liste bekannter IDs im Router mit `replace` auf die neue Adresse übertragen. Fremde Fragmente niemals als beliebiges Weiterleitungsziel verwenden.

### Schritt 2 – Eine lesbare Artikelseite umsetzen

Die Abschnitte aus [Blog.vue](httpdocs/frontend/src/pages/Blog.vue) in eine Komponente auslagern, die eine Sprachfassung erhält. Diese Komponente in Übersicht und Detailansicht wiederverwenden. Das Heimnetzdiagramm bleibt interaktiv. Den aktuellen Stand und den geplanten Umbau zusätzlich als Text beschreiben. Beim Beitrag zur Bachelorarbeit den PDF-Link, die Sprache des Dokuments und die korrekte Bezeichnung beibehalten.

Über dem Artikel einen Link zur Übersicht, darunter einen thematisch passenden nächsten Beitrag anbieten. Beim Sprachwechsel anhand der gemeinsamen ID den übersetzten URL-Namen auflösen. Den Fokus nach dem Wechsel auf die Artikelüberschrift setzen. Bei unbekannten Artikeln einen sinnvollen Fehlerzustand und beim Hosting möglichst HTTP 404 liefern.

### Schritt 3 – Vorschauen schon beim Build erzeugen

Die Website wird statisch per FTP ausgeliefert. Deshalb lässt sich nach dem Vite-Build für jede gültige Artikeladresse eine eigene HTML-Datei erzeugen. Das Build-Skript muss den tatsächlich verwendeten Ausgabeordner akzeptieren, lokal `dist` und im Deployment `dist-ftp`.

1. Aus der fertigen HTML-Vorlage die Verweise auf die gebauten CSS- und JavaScript-Dateien übernehmen. Pro Sprache und Artikel eine Datei unter dem jeweiligen Pfad anlegen. Die Apache-Regeln so abstimmen, dass Verzeichnisindex, abschließender Schrägstrich und kanonische URL einheitlich sind.
2. Pro Artikel eindeutige Werte für `title`, `description`, `lang`, `canonical` und wechselseitige Sprachverweise aus derselben Datenquelle erzeugen. Alte globale Werte ersetzen, damit jedes Feld genau einmal vorkommt.
3. Für geteilte Links `og:type=article`, `og:title`, `og:description`, `og:url`, `og:image` und `og:image:alt` ausgeben. Absolute HTTPS-Adressen auf Specialcode.de verwenden. Nach Möglichkeit dieselben Metadaten beim internen Navigieren durch Vue aktualisieren.
4. Ein lokales, für die Vorschau gut lesbares Bild im Querformat vorbereiten, beispielsweise 1200 × 630 Pixel als JPEG. Beim Heimnetz nur eine vereinfachte Darstellung ohne Adressen und Zugangsdaten nutzen. Bei der Bachelorarbeit keine Kopfzeile mit persönlichen Kennnummern abbilden.
5. Dynamischen Text kontextgerecht für HTML und Attribute maskieren. Bei einer späteren statischen Vorabdarstellung des Artikeltexts die Verwendung von `window`, `document` und Browserspeicher auf die Browserphase beschränken.
6. Erst nach erfolgreicher Erzeugung Sitemap und FTP-Artefakt schreiben. In der Sitemap ausschließlich endgültige Hauptdomain-URLs aufführen. Die alte Domain bleibt eine Weiterleitung.

### Abnahme und Rückweg

Eine direkte Anfrage ohne JavaScript muss schon den richtigen Seitentitel und ein abrufbares Vorschaubild liefern. Anschließend dieselbe Seite durch interne Navigation öffnen und beide Ergebnisse vergleichen. Alte Links, Sprachwechsel, Browser-Zurück und direkte Seitenaufrufe testen. Eine Vorschau bei einem externen Anbieter erst nach Freigabe mit der öffentlichen URL testen. Bis zur erfolgreichen Umstellung die alten Hash-Links funktionsfähig halten. Wenn die neuen Pfade schon veröffentlicht wurden, bei einem Rückbau auf die weiter funktionierenden Beiträge umleiten.

## 3. Automatische Prüfungen

### Bestehender Ablauf

Der [Deployment-Workflow](.github/workflows/deploy.yml) reagiert auf Änderungen am Branch `v2`. Er installiert die Frontend-Abhängigkeiten, führt Node-Tests aus, baut die Website und stellt das FTP-Paket zusammen. Der Vorschlag erweitert diesen Ablauf um wiederholbare Prüfungen für Codeänderungen und das fertig gebaute Paket.

### Schritt 1 – Prüfung und Veröffentlichung trennen

1. Einen eigenständigen Prüfworkflow für Pull Requests und Änderungen an `v2` vorsehen. Der Workflow erhält lesenden Zugriff auf das Repository. Für Tests werden keine FTP-Zugänge und keine produktiven Maildaten benötigt.
2. Dieselbe Prüflogik in der Veröffentlichung wiederverwenden. Das geprüfte Paket eindeutig dem Commit zuordnen und genau dieses Artefakt ausliefern. Bei fehlgeschlagenen Pflichtprüfungen die Veröffentlichung stoppen.
3. Deployment-Zugänge nur in den veröffentlichenden Jobs verwenden. Die Hauptdomain zuerst aktualisieren. Die alte Domain erhält weiterhin nur die Weiterleitung.
4. Eine periodische Prüfung der Lockfiles als gesonderten Workflow vorsehen. Sie soll neue Meldungen sichtbar machen und keine Veröffentlichung auslösen. Updates als eigene, prüfbare Änderungen behandeln.

### Schritt 2 – Lokale Kommandos als Grundlage

Vom Projektstamm aus lassen sich die wesentlichen Schritte in einer frischen Arbeitskopie nachvollziehen.

```bash
cd httpdocs/frontend
npm ci
node --test
npm audit --json
npm run build
cd ../../app
composer validate --no-check-publish
composer audit --locked
cd ..
find httpdocs/api app/security -name '*.php' -exec php -l {} \;
```

Die CI sollte den Rückgabewert jeder Prüfung auswerten. Bei der PHP-Prüfung jeden Dateifehler an den Job weitergeben, beispielsweise mit einer Schleife unter `set -e`. Prüfungen auf bekannte Abhängigkeitsprobleme getrennt nach Produktions- und Entwicklungsabhängigkeiten auswerten. Eine fehlende Verbindung zum Paketdienst als unvollständige Prüfung melden. Für begründete Ausnahmen Verantwortlichkeit, Begründung und nächsten Prüftermin dokumentieren.

### Schritt 3 – Das tatsächliche Auslieferungspaket prüfen

- Einen temporären lokalen Apache mit denselben Rewrite-Regeln und MIME-Typen starten. Prüfen, ob die relevanten `.htaccess`-Dateien im heruntergeladenen Artefakt enthalten sind und verarbeitet werden.
- Die Startseite, Sprachrouten, Galerie, Blog, Sitemap und ein fehlendes Bild aufrufen. Statuscodes, Inhaltstypen, kanonische Adressen, Sprache und Sicherheitsheader kontrollieren. Fehlende Bilder dürfen keine Vue-Startseite als Bild erhalten.
- Anfragen mit den beiden alten Hostnamen lokal simulieren. Zielhost, Pfad, Query und HTTP 301 prüfen. Außerdem sicherstellen, dass die Hauptdomain keine Schleife erzeugt.
- Im Paket nach unerwarteten Konfigurationsdateien, Protokollen, Maildaten und Testdateien suchen. Nur die betroffenen Pfade protokollieren. Für den Kontakttest temporäre Schlüssel, lokale Testdaten und einen isolierten Mailersatz verwenden.
- Direkte Zugriffe auf interne Anwendungsordner im lokalen Testpaket müssen abgewiesen werden. Den positiven und den abgelaufenen ALTCHA-Nachweis lokal prüfen. Keine echten Kontaktanfragen versenden.

### Schritt 4 – Bedienung und Geschwindigkeit beobachten

| Test | Reproduzierbare Durchführung | Bewertung |
| --- | --- | --- |
| Layout | Startseite bei 320, 390, 640, 641, 768 und 1440 Pixeln öffnen, alle drei Karten einzeln ausklappen | Gleiche Kartenmaße mit höchstens einem Pixel Rundungsabweichung, kein horizontaler Überlauf |
| Navigation | Menü auf Handy, Tablet und Desktop öffnen, per Tastatur bedienen, Sprache wechseln | Richtige Öffnungsrichtung, Fokus bleibt im Dialog, Escape führt zurück |
| Galerie | Übersicht mit leerem Cache laden, alle acht Varianten einzeln öffnen, Details und Vollbild prüfen | Keine großen Fotos in der Übersicht, kein Sprung im Layout, genau ein Bildwechsel pro Wischgeste |
| Blog | Beide Sprachen, Direktlinks, Heimnetzumschaltung und PDF-Link prüfen | Passender Artikel, keine privaten Netzwerkangaben im Diagramm |
| Ladeverhalten | Lokalen Produktionsbuild mit festem Geräteprofil und gleicher Netzsimulation mehrfach laden | Median und Streuung für Ladezeit, übertragenes Datenvolumen und Layoutverschiebungen dokumentieren |
| Barrierearme Bedienung | Tastatur, reduzierte Bewegung, Vergrößerung und Touch getrennt testen | Lesbare Beschriftungen, sichtbarer Fokus, keine ausschließlich über Hover erreichbare Aktion |

Zuerst mehrere vergleichbare Läufe als Ausgangswert sammeln. Für feste Dateigrößen kann eine Prüfung sofort fehlschlagen. Bei schwankenden Laufzeiten zunächst Abweichungen protokollieren und Grenzwerte erst nach stabilen Messreihen festlegen. Bei Fehlern die betroffene Route, Fenstergröße, Version und einen Screenshot ohne vertrauliche Daten als kurzlebiges Testartefakt sichern.

### Rückweg

Das zuletzt funktionierende geprüfte Paket für einen möglichen Rückwechsel bereithalten. Serverseitige Geheimnisse und Logdateien bleiben außerhalb des Pakets. Nach einem Rückwechsel die wichtigsten Seiten, die Galerie und den Kontaktweg erneut prüfen. Eine fehlerhafte neue Prüfung einzeln korrigieren, ohne bestehende Prüfungen abzuschalten.

## 4. Fotogalerie

### Ziel und Bestand

Die Varianten bleiben eigenständige Vue-Komponenten. Bildmotive, Reihenfolge, Zuordnung und bestehende Interaktionen bleiben erhalten. Nur die Bildauslieferung, die Bedienung im Vollbild und die dafür erforderlichen Teile der jeweiligen Ansicht werden gemeinsam umgesetzt. Die JPEG-Originale unter `src/assets/Pictures/Gallery/` bleiben unverändert.

| Variante | Zu erhalten | Konkrete Optimierung |
| --- | --- | --- |
| Hover | Fünf Motive mit Titel und Kategorie beim Überfahren | Kleine Vorschauen, sichtbare Beschriftung auf Touch-Geräten, Öffnen per Klick oder Tastatur |
| Masonry | Achtzehn Bilder im gemischten Raster | Vorschaubilder im Raster, die bisherige Einzelansicht erhält Vor- und Zurücknavigation |
| Diashow | Vier Motive, Miniaturleiste, Navigation und automatischer Wechsel | Nur das aktuelle Bild groß laden, Miniaturen separat halten, Timer pausieren und Wischen unterstützen |
| Vergleich | Vier Mondmotive, Quellen, Schieberegler, Drag-and-drop und Einzelbild | Vier kleine Vorschauen, nur ausgewählte Vergleichsbilder groß laden, Bildwechsel und Regler voneinander trennen |
| Städte | Vier Orte, aufklappende Flächen, Fahnen und Ortsinformationen | Kleine Startbilder, große Darstellung erst nach Auswahl, Foto ohne Informationstafel betrachten können |
| Karten | Fünf aufklappende, auf dem Desktop geneigte Karten | Ruhende Karten als Vorschau, bedienbarer Vollbildzugang nach dem Aufklappen |
| Raster | Neun Tierporträts im 3 × 3-Raster mit lokaler Vergrößerung | Vergrößerung beibehalten und eine zusätzliche Vollbildaktion im vergrößerten Zustand anbieten |
| Boxen | Vier Felder mit Bildunterschrift und Vergrößerung | Kleine Bilddateien in der Ruheansicht, Vollbild unabhängig vom Vergrößerungseffekt |

### Schritt 1 – Ausgangszustand erfassen

Die acht bisherigen WebP-Vorschauen der Übersicht umfassen zusammen 215.738 Bytes. Dieser Wert dient als direkte Vergleichsbasis. Für die einzelnen Ansichten getrennt messen, was beim Öffnen, bei der ersten Auswahl und beim Weiterblättern geladen wird. Dabei Cache-Zustand, Browser, Fenstergröße und Pixeldichte festhalten. Das gesamte Ausgabe-Verzeichnis enthält mehrere Formate und ist kein Maß für die Datenmenge eines Seitenaufrufs.

### Schritt 2 – Vorhandene Bilder aufbereiten

1. Die JPEGs der fünf Motivordner Box, Card, Grid, Slide und Vergleich nach Dateiname zuordnen. Doppelte Namen ablehnen. Die vorhandene Bildauswahl deckt 26 unterschiedliche Fotos ab. Die Vespa im übergeordneten Ordner gehört nicht zu diesen acht Ansichten.
2. Von jedem Original eine Vorschau mit maximal 540 Pixeln und eine Detailfassung mit maximal 1440 Pixeln an der längsten Seite erzeugen. Seitenverhältnis und Ausrichtung erhalten. Kleinere Quellen wie Mond 2 nicht hochskalieren.
3. AVIF direkt aus den Originalen kodieren. Die bestehenden WebP-Dateien als Alternative behalten, fehlende Vorschaubilder ergänzen. Beim Export Metadaten entfernen. Keine zusätzlichen externen Bilddienste verwenden.
4. Fotos mit feinen Strukturen, dunklen Flächen und Fell in beiden Formaten stichprobenartig vergleichen. Besonders auf Treppenstufen am Mondrand, Detailverlust im Wasser und Farbstufen am Himmel achten. Bei auffälligen Abweichungen die Kodierung gezielt anpassen.
5. Die fertigen Dateien versionieren. Der normale Build soll keine installierten Bildwerkzeuge und keinen erneuten Rechenaufwand für unveränderte Fotos benötigen.

### Schritt 3 – Ressourcen gezielt anfordern

Eine gemeinsame Bildkomponente rendert ein HTML-`picture` mit AVIF-Quelle und WebP-Bild. Die Galerie verwendet pro Foto einen eindeutigen Schlüssel. Eine kleine Ansicht darf nur die Vorschaufassung referenzieren. Für das aktive Detailbild wird die größere Fassung angeboten. Wenn der Browser die AVIF-Quelle nicht unterstützt, kann er das WebP-Bild verwenden. Auch bei einer fehlgeschlagenen AVIF-Anfrage die WebP-Fassung versuchen.

Die Übersicht reserviert den Platz der Kacheln bereits mit CSS. Die acht Ansichten werden weiterhin erst bei Auswahl geladen. Anstelle unsichtbarer großer Bilder im DOM bekommen Miniaturen eigene Quellen. Verdeckte oder inaktive Fotos dürfen keine unnötigen großen Anforderungen auslösen. Beim schnellen Durchblättern muss ein verspätetes Ergebnis zum aktuell angezeigten Foto gehören.

### Schritt 4 – Vollbild und Wischgesten

Der erste Dialog enthält weiterhin die jeweilige Galerie. Eine zweite, gemeinsame Fotoansicht legt sich darüber. Sie zeigt das vollständige Foto mit korrektem Seitenverhältnis, den Namen, die aktuelle Position, den Rückweg und zwei Navigationspfeile. Die Reihenfolge kommt aus der geöffneten Galerie. Das letzte Bild führt wieder zum ersten.

- Horizontal nach links wischen zeigt das nächste Foto, nach rechts das vorherige. Kleine Bewegungen, vertikales Scrollen und Mehrfingerbedienung dürfen keinen Bildwechsel auslösen.
- Die Pfeiltasten und sichtbare Schaltflächen bieten dieselbe Navigation. Die Schaltflächen erhalten verständliche deutsche und englische Namen.
- Der erste Rückweg schließt die Fotoansicht. Die darunterliegende Galerie behält den Zustand und ihre Scrollposition. Der nächste Rückweg schließt die Galerie. Bei zusätzlichem Browser-Vollbild kann Escape zunächst diesen Modus verlassen.
- Auf Geräten ohne native Vollbildfunktion nutzt die Fotoansicht die verfügbare Browserfläche. Bedienelemente sollen auch im Querformat und an Displayausschnitten erreichbar bleiben.
- Der Mondschieber behält seine eigene horizontale Geste. Die Diashow pausiert während der Einzelansicht. Bei reduzierter Bewegung beginnt kein automatischer Wechsel.

### Schritt 5 – Prüfen und zurückrollen

Jeweils `/galerie` und `/gallery` direkt öffnen. Eine schmale Hochformatansicht, ein kurzes Querformat, ein Tablet und ein großes Desktopfenster verwenden. Jede Variante öffnen, ein Bild ansehen, mit Pfeiltasten und per Touch navigieren, die Einzelansicht schließen und die ursprüngliche Bedienung prüfen. Zusätzlich die Netzwerkanfragen für die Übersicht, die Diashow und den Vergleich kontrollieren. Mit absichtlich fehlgeschlagener AVIF-Anfrage den Rückfall auf WebP lokal testen.

Bei Problemen mit einem Format kann die gemeinsame Bildkomponente auf WebP zurückgestellt werden. Die Originalfotos, WebP-Dateien und die acht Vue-Komponenten bleiben verfügbar. Bilddateien aus älteren Veröffentlichungen erst entfernen, wenn sie von keiner noch verwendeten Version mehr referenziert werden.

### Umgesetzte Dateien und Bedienung

| Datei im Frontend | Aufgabe |
| --- | --- |
| [tools/gallery-images.mjs](httpdocs/frontend/tools/gallery-images.mjs) | Konvertiert die vorhandenen JPEGs lokal. Prüft doppelte Dateinamen und unbekannte Bildschlüssel. |
| [Gallery.vue](httpdocs/frontend/src/pages/Gallery.vue) | Verwaltet acht Einträge, den Dialog für die gewählte Variante und die darüberliegende Fotoansicht. |
| [GalleryPhoto.vue](httpdocs/frontend/src/components/gallery/parts/GalleryPhoto.vue) | Wählt Vorschau oder Detailfoto, bietet AVIF und WebP an und zeigt bei längeren Ladevorgängen einen kleinen Indikator. |
| [PhotoViewer.vue](httpdocs/frontend/src/components/gallery/parts/PhotoViewer.vue) | Stellt Foto, Position, Titel und Navigation dar. Bietet bei Browserunterstützung zusätzlich natives Vollbild an. |
| [FullPhotoButton.vue](httpdocs/frontend/src/components/gallery/parts/FullPhotoButton.vue) | Öffnet das gewählte Motiv über das diagonale Pfeilsymbol. |
| [gallery.js](httpdocs/frontend/src/components/gallery/parts/gallery.js) | Verbindet die Varianten mit der Fotoansicht und wertet Wischgesten aus. |
| [public/.htaccess](httpdocs/frontend/public/.htaccess) | Legt die Bildtypen für AVIF und WebP auf Apache mit mod_mime fest. |
| [test/site.test.js](httpdocs/frontend/test/site.test.js) | Prüft Varianten, Größenbudgets, Vollständigkeit der Bildfassungen und Gestenrichtung. |

In Hover und Masonry öffnet ein Klick auf ein Motiv die Fotoansicht. In der Diashow dafür auf das Hauptbild tippen. Bei Karten, Boxen, Städten und Raster zuerst das Motiv auswählen und anschließend das diagonale Pfeilsymbol benutzen. Beim Mondvergleich befindet sich das Symbol auf der Vergleichsfläche. Die Fotoansicht beginnt mit dem zuletzt ausgewählten Bild und umfasst nur die zugehörige Serie.

Beim Wischen muss die horizontale Bewegung mindestens 45 CSS-Pixel und mindestens das 1,5-Fache der vertikalen Bewegung betragen. Der Mondschieber verwendet eigene Zeigerereignisse. Sein Verschieben ändert die Trennlinie kontinuierlich. Links und rechts lassen sich per Drag-and-drop unterschiedliche Vergleichsbilder zuweisen. Die zweite Mondaufnahme bleibt ein separat betrachtbares Einzelmotiv.

Die Diashow wechselt alle fünf Sekunden, solange der Tab sichtbar ist und die Wiedergabe läuft. Eine manuelle Auswahl, Wischen oder das Öffnen der Fotoansicht pausiert sie. Zur Fortsetzung den Wiedergabeknopf neben den Miniaturen benutzen. Bei aktivierter reduzierter Bewegung startet die Diashow im pausierten Zustand.

### Bilder lokal neu erzeugen

Die lokal verwendeten Werkzeuge waren Node.js 24, ImageMagick 7 mit dem Befehl `magick` und libavif mit `avifenc` 1.4.2. Für den normalen Betrieb und den Build reichen die vorbereiteten Dateien aus. Die Bildwerkzeuge sind nur bei erneuter Konvertierung erforderlich.

Aus dem Projektstamm für eine einzelne aktualisierte Aufnahme ausführen.

```bash
cd httpdocs/frontend
node tools/gallery-images.mjs Wasserfall
node test/site.test.js
npm run build
```

Ohne Bildnamen verarbeitet `node tools/gallery-images.mjs` alle 26 Motive. Mehrere Namen lassen sich mit Leerzeichen trennen. Dateinamen ohne Endung angeben und Großschreibung, Umlaute und Unterstriche beibehalten. Das Skript verarbeitet die Quelle lokal, begrenzt die längste Kante und schreibt AVIF mit Qualität 48 für Vorschauen und 59 für Detailbilder. Es verwendet vier Encoder-Threads, Geschwindigkeit 6 und 4:2:0-Farbunterabtastung. Es legt nur fehlende WebP-Fassungen an, um die bisher optimierten Dateien zu erhalten.

**Wichtig beim späteren Austausch eines Motivs.** Wird der Inhalt einer bestehenden JPEG-Datei geändert, vor der Konvertierung die beiden gleichnamigen WebP-Fassungen aus `web/` und `web/thumb/` außerhalb dieser Verzeichnisse sichern und verschieben. Andernfalls zeigen Browser ohne AVIF-Unterstützung weiterhin das alte Motiv. Nach dem Export die neuen Dateien in beiden Formaten kontrollieren. Neue Motive zusätzlich in der passenden Vue-Komponente mit deutschem und englischem Titel eintragen und die erwartete Anzahl im Test anpassen.

### Messwerte vom 17. Dezember 2026

| Umfang | WebP in Bytes | AVIF in Bytes | Ersparnis |
| --- | ---: | ---: | ---: |
| Acht Kacheln in der Übersicht | 215.738 | 113.978 | 47,2 % |
| Alle 26 Vorschauen | 742.074 | 404.866 | 45,4 % |
| Alle 26 Detailbilder | 5.364.232 | 3.492.822 | 34,9 % |

Die erste Zeile entspricht außerdem den im Chromium-Test des lokalen Produktionsbuilds gemessenen Bilddaten. Pro Aufruf wurden genau acht AVIF-Dateien mit insgesamt 113.978 Bytes Antwortinhalt geladen. Die beiden anderen Zeilen vergleichen die Dateibestände. Keine Variante lädt alle 26 Detailbilder beim Öffnen. Die Prozentwerte beziehen sich auf Bilddaten. Verbindungsaufbau, Browserleistung und Laufzeit im Mobilfunknetz wurden nicht gemessen.

In der laufenden Entwicklungsansicht kamen beim Öffnen der Diashow nach der Übersicht drei Bilddateien hinzu. Alanya wurde als Detailbild geladen, Wasserfall und Katze 4 als Vorschauen. Die Miniaturen von Alanya und Berge hatte der Browser bereits. Die drei zusätzlichen Dateien ergeben zusammen 213.037 Bytes. Ohne Wiederverwendung ergeben alle vier Miniaturen und das erste Detailbild zusammen 250.293 Bytes. Die vier bisher für die Miniaturleiste verwendeten großen WebP-Dateien umfassen zusammen 1.232.154 Bytes.

### Durchgeführte Kontrollen

- Produktionsbuild mit lokalem Apache und Chromium in 320 × 640, 390 × 844, 760 × 380, 768 × 1024 und 1280 × 800. Alle acht Varianten je Größe geöffnet, in die Fotoansicht gewechselt, gewischt, per Tastatur zurückgeblättert und geschlossen. Das Querformat wurde auf Englisch getestet.
- Beim Öffnen der Diashow ein großes Foto und vier Vorschauen, beim Vergleich zwei große Fotos und vier Vorschauen. Die anderen sechs Varianten starteten jeweils mit Vorschaubildern.
- AVIF-Anfragen bei 390 × 844 absichtlich blockiert. Sowohl die Übersicht als auch die Fotoansicht der Hover-Galerie luden WebP. Browser-Vollbild bei 1280 × 800 aktiviert und wieder verlassen.
- Zwei Mondbilder per Schieber verglichen, per Tastatur verschoben, ein anderes Motiv per Drag-and-drop zugewiesen und zwischen Einzelbild und Vergleich gewechselt. Die Diashow zusätzlich mit automatischem Wechsel, manuellem Pausieren und Blättern über das Ende der Serie hinaus kontrolliert.
- Die acht Node-Tests und der Vite-Build liefen erfolgreich. Die Browserläufe waren lokale Prüfungen. Die vorgeschlagene Browserautomatisierung aus Abschnitt 3 bleibt ein eigenes Vorhaben. Externe Ortsdienste wurden während der Browsertests blockiert. Tests auf realen Mobilgeräten und in Safari stehen aus.
