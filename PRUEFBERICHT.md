# Specialcode.de · Prüfung vom 17. Dezember 2026

Geprüft wurden der lokale Arbeitsstand und ein lokal aus dem FTP-Workflow erzeugtes Paket. Für den Designvergleich wurden die öffentlichen Dateien von Specialcode.de abgerufen. Die Konfiguration der Produktionsserver, DNS, Zertifikate, Mailkonten und die Search Console waren nicht Teil des Tests. Es wurden weder Anfragen an das Live-Kontaktformular gesendet noch Änderungen veröffentlicht.

## Nachtrag vom 18. Dezember 2026

Der lokale Branch und `origin/v2` enthalten die zuvor fehlenden beiden Commits. Die GitHub-Tags [anpassungen](https://github.com/Cedric-CJ/AboutMe/releases/tag/anpassungen) und [anpassungen.1](https://github.com/Cedric-CJ/AboutMe/releases/tag/anpassungen.1) markieren den Funktionsumfang und die anschließende Korrektur der Demo. Die 14 automatischen Tests und der Produktionsbuild waren erfolgreich.

Die [lokale Bestellprüfung](http://localhost:5173/bestellpruefung) zeigt den Bestätigungstext und die Auswertung getrennt. Aus Testfall 5 stammen die Anzahl der Rohre und der bestätigte Positionspreis. Der Vergleichspreis der Bestellung und der Wortlaut sind Beispielangaben. Beim Verlassen der Seite wird das Prüfprotokoll verworfen.

In Chromium wurden die vier Fälle, Eingaben, Zurücksetzen, Entwurf, Protokoll und Sprachwechsel getestet. Die lokalen Vorschaubilder für die saisonalen Ergänzungen liegen in [Vorschau](Vorschau/index.html). Der [GitHub-Build](https://github.com/Cedric-CJ/AboutMe/actions/runs/50285210960) liegt lokal als [ZIP-Datei](Vorschau/Specialcode-e5d78f8.zip) vor. Der SHA-256-Wert entspricht dem GitHub-Artefakt. Die ausgelieferte Demo wurde daraus unter lokalem Apache geprüft. Das Paket enthält keine Mailkonfiguration.

### Stand des Hostings um 12.29 Uhr

GitHub hat den Build für den Commit `e5d78f8` erstellt. Auf der Hauptdomain kommt beim Abruf der Bestellprüfung weiterhin die frühere HTML-Datei mit `index-D4UFnwCb.js` zurück. Das aktuelle Paket verwendet `index-CI8hdCxR.js`. Die neue Content Security Policy und die permanente Weiterleitung sind bei beiden Varianten von Spezialcode.de sichtbar. Die Weiterleitung erhält Pfad und Abfrageparameter. Die GitHub-Protokolle melden für das Konto mit dem Suffix `_2` einen abgeschlossenen Upload. Der separate Upload für die Weiterleitung ist zweimal mit einem Verbindungsabbruch fehlgeschlagen.

Vor der nächsten Veröffentlichung die Zuordnung der beiden Hostingkonten zum jeweiligen Webverzeichnis abgleichen. Der lokal vorbereitete [Workflow-Vorschlag](Vorschau/Hosting-Zuordnung.patch) ist noch nicht veröffentlicht. Er würde das Konto ohne Suffix für die Hauptdomain verwenden und die bestehende Weiterleitung anschließend über HTTPS prüfen. Die automatisierte Freigabe erfordert hierfür eine Bestätigung der Kontozuordnung. Die Liste der im Paket ausgelieferten Dateien enthält keine Zugangsdaten.

## Vor dem Veröffentlichen

1. Die früheren Beispiele in `app/secure-config/README.md` enthielten kodierte SMTP-Passwörter. Falls diese Werte jemals als Zugangsdaten dienten, beim Anbieter ersetzen und die Konfiguration auf dem Server aktualisieren. Die Beispiele bleiben in früheren Git-Versionen enthalten.
2. Beide Sprachen verwenden das Specialcode-Postfach mit dem bisherigen Suffix `_EN`. Den zufälligen ALTCHA-Schlüssel und die Maildaten getrennt vom Git-Repository auf dem Server hinterlegen. Die automatische Kopie an eine private Adresse ist entfernt. Eine zusätzliche Kopie setzt die bewusst konfigurierte Option `MAIL_BACKUP_BCC` voraus.
3. PHP braucht Schreibrechte für `app/logs`. Der Spamschutz merkt sich dort kurzzeitig pseudonymisierte Kennungen und bereits benutzte Nachweise. Ohne Schreibzugriff wird der Versand abgebrochen. Der tatsächliche Mailversand ist noch offen.
4. Die bisherige Domain braucht für HTTPS-Weiterleitungen weiterhin DNS, Hosting und ein gültiges Zertifikat. Das Deployment spielt zuerst die Hauptseite ein und danach die Umleitungen. Die Weiterleitung bleibt aktiv, solange die alte Domain erreichbar ist. Nach dem Abschalten entfällt der alte FTP-Job.
5. Nach dem Upload die Domainweiterleitung und das Kontaktformular gesondert prüfen.
6. Die Website verlinkt die [Abschlussfassung vom 6. August 2026](https://github.com/Cedric-CJ/Bachelorarbeit/blob/main/Bachelorthesis_Cedric_Jon_Arnhold_2026-Wirtschaftsinformatik.pdf). Die frühere Vorfassung mit Matrikelnummer ist im öffentlichen GitHub-Repository weiterhin vorhanden.
7. Das Geburtsdatum für die Altersberechnung ist im ausgelieferten JavaScript nachvollziehbar. Im Heimnetzdiagramm stehen weder IP-Adressen noch Ports oder Zugangsdaten.

## Prüfergebnisse

| Bereich | Ergebnis |
| --- | --- |
| Abhängigkeiten | npm meldete anfangs 19 betroffene Pakete einschließlich Build-Werkzeugen. Im aktualisierten Lockfile meldeten npm und Composer jeweils null bekannte Sicherheitsmeldungen. PHPMailer wurde von 6.12.0 auf 7.5.0 aktualisiert. |
| Kontakt | PHP-Syntax, lokaler ALTCHA-Dialog, zeitlich begrenzte Nachweise und Sperre für wiederholte Übermittlungen geprüft. Keine öffentlichen Debug-Pfade oder SMTP-Fehlerdetails. Entwürfe bleiben auf ausdrücklichen Wunsch im aktuellen Tab. |
| Deployment | Apache liefert unter der alten Domain einen 301 mit Pfad und Query. Die Hauptdomain liefert die Vue-Routen, blockiert den Zugriff auf das App-Verzeichnis und sendet eine Content Security Policy. Die erzeugten Artefakte enthalten die notwendigen .htaccess-Dateien. Die tatsächliche Verarbeitung durch den Hoster ist offen. |
| Galerie | Die acht Vorschaubilder umfassen mit AVIF insgesamt 113.978 Bytes, mit WebP 215.738 Bytes. Ursprünglich waren es 12.674.725 Bytes. Alle acht Varianten in fünf Bildschirmgrößen mit Vollbildansicht und simulierten Wischgesten in Chromium geprüft. Externe Ortsdaten waren blockiert. Die [ausführliche Dokumentation](WEITERENTWICKLUNG.md#4-fotogalerie) enthält die Messbedingungen und die Anleitung zur Bildkonvertierung. |
| Darstellung | Zehn deutsche und englische Routen bei 320, 768 und 1440 Pixeln in Chromium geprüft. Keine Tests auf physischen Geräten oder in Safari. Sprachwechsel, direkte Beitragslinks, Zurück-nach-oben-Button und drei Saisonmotive getestet. |
| Menü und Startseite | Bei 320, 390, 640, 641, 768, 1024 und 1366 Pixeln bleiben alle drei Karten auch nach dem Aufklappen gleich groß. Der Menüeinzug von oben gilt bis 640 Pixel und bei kurzen Touch-Displays im Querformat bis 960 × 480 Pixel. Touch mit 844 × 390 und 1024 × 768 in Chromium simuliert. |
| Über mich und Weihnachten | Animation der Begriffe und Einblendung aller acht Stationen bei 320, 390, 768 und 1280 Pixeln geprüft. Die Weihnachtsfarben, der Baum, die Schneeränder und der Schneefall stammen aus dem Stand von `origin/v2`. Die Einstellung im Menü schaltet die Dekoration und den saisonalen Farbakzent gemeinsam aus. |
| Aktuelles | Das aktuelle Heimnetz hat 13 anklickbare Komponenten. Öffnen und Schließen der Dialoge inklusive Tastaturbedienung und Fokusrückgabe in fünf Bildschirmgrößen geprüft. Bestehende Beitragsadressen funktionieren weiterhin. Die deaktivierten Routen für Leistungen leiten mit HTTP 302 zur passenden Startseite um. Die Komponente bleibt im Quellcode erhalten. |
| Auffindbarkeit | Eigene Titel, Beschreibungen, kanonische URLs und Sprachverweise, Sitemap und verlinkte Beiträge. Die Hauptinhalte werden ohne Scrollgeste gerendert. Die Website verwendet weiterhin clientseitiges Vue-Rendering. Eine tatsächliche Indexierung ist nicht geprüft. |

Der manuelle Abgleich orientierte sich an den Bereichen Frontend, Performance und Deployment aus [RepoLens](https://github.com/TheMorpheus407/RepoLens) und am [Google-Leitfaden](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=de). Es gab keinen vollständigen automatischen RepoLens-Lauf. Weitere Referenzen sind die [PHPMailer-Sicherheitshinweise](https://github.com/PHPMailer/PHPMailer/releases/tag/v7.4.0), [GitHub-Artefakte](https://github.com/actions/upload-artifact) und die [OWASP-Empfehlungen zu HTTP-Headern](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html).

## Lokal wiederholen

Im Verzeichnis `httpdocs/frontend` mit `npm ci` die Abhängigkeiten installieren. `npm run dev:vite` startet die Oberfläche. `npm run dev` startet zusätzlich das PHP-Backend, wenn PHP mit mbstring verfügbar ist. Der lokale Server benötigt einen eigenen temporären ALTCHA-Schlüssel. Die Vorschau der Motive ist nur im Entwicklungsmodus über `/?theme=none`, `/?theme=halloween`, `/?theme=easter` und `/?theme=winter` aktiv. Die automatische Anzeige richtet sich nach dem lokalen Kalender. Halloween läuft vom 25. bis 31. Oktober, Ostern von Karfreitag bis Ostermontag und das Weihnachtstheme vom Montag nach Totensonntag bis einschließlich 6. Januar. Im Menü lassen sich die Motive abschalten.

Die 14 automatischen Tests laufen im Verzeichnis `httpdocs/frontend` mit `node --test`. Der Produktionsbuild entsteht mit `npm run build`. Für die Paketprüfung dienen `npm audit` und im Verzeichnis `app` der Aufruf `composer audit --locked`.

## Ergänzung vom 18. Dezember 2026

### Darstellung und Speicherung

Die [Vorschau](Vorschau/index.html) enthält die Startseite auf Smartphone und Desktop, das Menü und drei Phasen des Intros. Bei aktiver Systemeinstellung für reduzierte Bewegung entfällt das Intro. Sonst dauert das Zeichnen des C 1,15 Sekunden. Der Punkt erscheint nach einer Pause von 430 Millisekunden. Das C wird von oben nach unten gezeichnet. Ohne Saison beginnt das Ausblenden bei 2,26 Sekunden, mit Saison bei 2,96 Sekunden. Das Accessoire erscheint zusammen mit dem i-Punkt und zwinkert einmal. Ohne Saison ist Rot die Standardfarbe. Der markierte Farbpunkt im Menü, der i-Punkt und der mittlere Farbwert des C stimmen überein. Für Fließtext und Überschriften auf dunklem Hintergrund gibt es im Weihnachtsmodus einen helleren Rotton.

Die Sprache folgt der URL. Der Browser merkt sich Lesestatus und Formularentwürfe auf Wunsch. Das Löschen über das Cookiesymbol entfernt die von der Website verwendeten Einträge und lädt die aktuelle Adresse neu. Der Test umfasst das Neuladen mit gespeicherter Farbe und das Zurücksetzen auf die Saisonfarbe. Die beiden lokalen Videos starten stumm beim Öffnen der Deutschlandtour und werden beim Schließen aus der Seite entfernt.

### Impressum, Datenschutz und Leitfaden

Die folgenden Hinweise sind eine technische und redaktionelle Prüfung. Vor einer Veröffentlichung sind Angaben zum tatsächlichen Betrieb zu bestätigen.

* [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html) betrifft unter anderem die Erreichbarkeit und Identität des Anbieters. Impressum und Datenschutzerklärung sind jetzt direkt aufrufbar. Die neue Anschrift muss für Zustellungen geeignet sein. Falls für das Angebot eine Umsatzsteuer- oder Wirtschaftsidentifikationsnummer, Registereintragung oder Zulassung vorliegt, die entsprechenden Pflichtangaben ergänzen. Keine persönliche Steueridentifikationsnummer veröffentlichen.
* Die redaktionelle Verantwortung für den Blog ist vorsorglich bei Cedric Jon Arnhold angegeben. Maßgeblich für journalistisch gestaltete Inhalte ist [§ 18 MStV](https://www.landesrecht-bw.de/bsbw/document/jlr-NNLBW00007E9DNN00000000043). Bei Verbrauchergeschäften die Voraussetzungen und Ausnahmen von [§ 36 VSBG](https://www.gesetze-im-internet.de/vsbg/__36.html) prüfen. Die frühere EU-Plattform zur Online-Streitbeilegung wurde [2025 eingestellt](https://eur-lex.europa.eu/eli/reg/2024/3228/oj).
* Die Anschrift des Hosters wurde mit dem [Impressum von netcup](https://www.netcup.com/en/contact/legal-notice) abgeglichen. Der konkrete Serverstandort, die Frist der Zugriffsprotokolle, der E-Mail-Anbieter und die Verträge zur Auftragsverarbeitung lassen sich aus dem Projekt allein nicht bestätigen. Die frühere pauschale Angabe von 14 Tagen ist durch Löschkriterien ersetzt. Bei fest eingestellter Frist diese in der Erklärung angeben.
* Für die Informationspflichten sind insbesondere [Art. 13 und 21 DSGVO](https://eur-lex.europa.eu/eli/reg/2016/679/oj) relevant. Bei der optionalen Abfrage der Ortsdaten die Empfänger, etwaige Drittlandübermittlungen und Garantien nach Art. 44 ff. praktisch und vertraglich klären. Der Klick allein belegt keine geeignete Übermittlungsgrundlage. Einstellungen, Lesestatus und Entwürfe fallen auch ohne Cookies unter die Prüfung nach [§ 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html). Die Erforderlichkeit dauerhaft gespeicherter Anzeigeeinstellungen ist im Einzelfall zu prüfen.
* Die [Informationen des BSI](https://mip2.bsi.bund.de/de/info-nis2-registrierung/) und das [BSI-Gesetz](https://www.gesetze-im-internet.de/bsig_2025/BJNR12D0B0025.html) bilden die Grundlage für den Abschnitt zu NIS-2. Ob ein Betrieb erfasst ist, hängt insbesondere von Tätigkeit, Sektor, Größe und Ausnahmen ab. Die Erstorientierung umfasst die Sammlung dieser Informationen, Zuständigkeiten und denkbare Risiken. Eine verbindliche Einstufung, Rechtsberatung, Zertifizierung und Umsetzung werden nicht angeboten.


### Saisonale Darstellung

Die [Vergleichsansicht](Vorschau/index.html) zeigt die drei Accessoires und die Variante ohne saisonale Dekoration. Im lokalen Chromium wurden alle vier Varianten in 320, 390 und 1366 Pixel Breite geprüft. Das C beginnt am oberen Bogen. Vor 1,58 Sekunden sind i-Punkt und Accessoire im Intro unsichtbar. Bei 2,39 Sekunden ist das Zwinkern in allen Saisonvarianten sichtbar.

Die sechs Flugbahnen verwenden ausschließlich CSS-Transformationen für Position, Neigung und Flügel. Unter 761 Pixeln Breite und auf langsam aktualisierenden Displays entfallen drei Fledermäuse. In Chromium liefen damit 9 statt 18 Animationen für die Fledermäuse. Das ist eine Zählung der Animationen. Akkulaufzeit und Bildrate auf schwacher Hardware wurden nicht gemessen. Mit reduzierter Bewegung entfallen Intro, Flug und Schneefall.
