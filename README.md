# Lunaria

**Ein persönlicher Zyklus-Tracker als Web-App: privat, offline nutzbar und ohne Server.**

Lunaria zeigt deinen Zyklus als Blüte, in der jedes Blütenblatt ein Tag ist. Die App erklärt, was dein Körper gerade macht, erkennt Muster in deinen Einträgen und vergleicht sie mit medizinischen Normwerten. Mit einem eigenen Partner-Modus und dem Zyklus-Link kann dein Partner auf seinem Handy sehen, in welcher Phase du bist, ohne dass dafür ein Server nötig ist.

Lunaria besteht aus einer einzigen HTML-Datei und läuft komplett im Browser. Alle Einträge bleiben auf dem Gerät, auf dem sie gemacht wurden.

> **Wichtig:** Lunaria ist kein Verhütungsmittel und kein Medizinprodukt. Die Prognosen beruhen auf deinen bisherigen Zyklen und können abweichen. Die App ersetzt keine ärztliche Beratung.

---

## Inhalt

- [Funktionen](#funktionen)
- [Datenschutz und Architektur](#datenschutz-und-architektur)
- [Dateien im Repository](#dateien-im-repository)
- [Installation mit GitHub Pages](#installation-mit-github-pages)
- [Auf dem iPhone installieren](#auf-dem-iphone-installieren)
- [Partner-Modus und Zyklus-Link](#partner-modus-und-zyklus-link)
- [App-Sperre](#app-sperre)
- [Backups](#backups)
- [Erinnerungen](#erinnerungen)
- [Updates einspielen](#updates-einspielen)
- [Wie Lunaria rechnet](#wie-lunaria-rechnet)
- [Medizinische Grundlagen und Quellen](#medizinische-grundlagen-und-quellen)
- [Browser-Unterstützung](#browser-unterstützung)
- [Problemlösung](#problemlösung)
- [Häufige Fragen](#häufige-fragen)
- [Lizenz](#lizenz)

---

## Funktionen

### Startseite
- **Zyklusblüte**: Jeder Tag des aktuellen Zyklus ist ein Blütenblatt, eingefärbt nach Phase (Menstruation, Follikelphase, fruchtbare Tage, Eisprung, Lutealphase). Der heutige Tag ist hervorgehoben.
- **Zyklustag, Phase und Countdown** bis zur nächsten Periode, mit Hinweis bei Verspätung.
- **Vorschau auf sieben Tage** mit den kommenden Phasen.
- **Hinweise**, zum Beispiel: Periode in wenigen Tagen erwartet, fruchtbares Fenster beginnt, Temperatur noch nicht gemessen, Medikamente noch nicht abgehakt.
- **Tipps zur Phase** zu Bewegung, Ernährung und Wohlbefinden.
- **„Was dein Körper gerade macht“**: ein schematischer Hormonverlauf (Östrogen, LH, Progesteron, FSH), angepasst an deinen Zyklus, mit einer Erklärung der Hormone und Körperzeichen der aktuellen Phase.
- **Training diese Woche**: Vorschläge für die nächsten sieben Tage, passend zur Phase.
- **Umschalter „Für mich“ und „Partner-Modus“** (siehe unten).

### Lebensphasen
- **Zyklus**: Standardmodus mit Prognosen und fruchtbarem Fenster.
- **Schwangerschaft**: Schwangerschaftswoche (SSW), Trimester, errechneter Termin nach der Naegele-Regel, Größenvergleich des Babys pro Woche, passende Symptome.
- **Perimenopause**: Tage seit der letzten Periode, Erfassung von Hitzewallungen und Nachtschweiß, Hinweis auf schwankende Zykluslängen.

### Eintrag
Für jeden Tag lässt sich erfassen:

| Bereich | Optionen |
| --- | --- |
| Blutung | Schmierblutung, leicht, mittel, stark |
| Stimmung | z. B. glücklich, ruhig, gereizt, traurig, ängstlich, sensibel |
| Symptome | z. B. Krämpfe, Kopfschmerzen, Brustspannen, Blähbauch; je nach Lebensphase weitere |
| Schmerzstärke | 0 bis 10 |
| Energie | 1 bis 5 |
| Basaltemperatur | in °C, mit Markierung für Störfaktoren (krank, Alkohol, kurz geschlafen) |
| Zervixschleim | trocken, feucht, cremig, wässrig, spinnbar |
| Ovulationstest (LH) | negativ, positiv, Peak |
| Schwangerschaftstest | negativ, positiv |
| Medikamente | die selbst angelegte Liste zum Abhaken |
| Sex | keiner, geschützt, ungeschützt |
| Schlaf | Stunden |
| Notiz | freier Text |

Alle Änderungen werden sofort gespeichert.

### Kalender
Monatsansicht mit tatsächlichen Periodentagen, prognostizierter Periode, fruchtbaren Tagen und Eisprung. Ein Tipp auf einen Tag zeigt dessen Zusammenfassung und öffnet den Eintrag.

### Insights
- **Überblick**: Ø Zykluslänge, Ø Periodendauer, Spanne und Anzahl der erfassten Perioden.
- **Gesundheits-Check**: vergleicht deine Einträge automatisch mit den Normwerten der FIGO (Internationaler Verband für Gynäkologie und Geburtshilfe) und weist auf mögliche Auffälligkeiten hin, zum Beispiel sehr kurze oder lange Zyklen, starke Schwankungen, lange Blutungen, starke Schmerzen, Zwischenblutungen, eine ausbleibende Periode oder häufige Stimmungstiefs vor der Periode.
- **Jahresrückblick**: Perioden, Zyklus-Spanne, häufigstes Symptom, häufigste Stimmung, Phase mit der meisten Energie, Anzahl der Temperaturmessungen.
- **Basaltemperaturkurve** je Zyklus mit Hilfslinie und automatischer Erkennung des Temperaturanstiegs (3-über-6-Regel).
- **Zykluslängen** der letzten Zyklen als Balken.
- **Deine Muster**: in welcher Phase bestimmte Symptome und Stimmungen typischerweise auftreten.
- **Energie und Schmerz je Phase** als Durchschnittswerte.

### Wissen
Zehn Themen mit Quellenangaben: normaler Zyklus, Warnzeichen und wann zur Ärztin, Hormone, fruchtbare Tage, symptothermale Methode, PMS und PMDS, Endometriose, Folsäure bei Kinderwunsch, Vorsorge, Perimenopause und Wechseljahre.

### Bericht für die Frauenärztin
Übersicht der letzten sechs Zyklen mit Beginn, Länge, Blutungstagen, maximalem Schmerz und erkanntem Eisprung, dazu Auffälligkeiten nach FIGO-Normwerten, häufigste Symptome, Medikamente und auf Wunsch die Notizen. Der Bericht lässt sich drucken, als PDF sichern oder als Datei herunterladen.

### Intro
Beim ersten Start erklärt ein interaktives Intro in acht Schritten die App und führt durch die Einrichtung. Unter **Mehr → Intro ansehen** lässt es sich jederzeit wieder öffnen.

### Beispieldaten
Über „Erst Beispieldaten ansehen“ (Intro) oder **Mehr → Beispieldaten ansehen** lässt sich die App mit erfundenen Daten ausprobieren. Dabei wird nichts gespeichert.

---

## Datenschutz und Architektur

```mermaid
flowchart LR
    A[GitHub Pages] -- liefert nur die App-Dateien --> B[Browser auf dem iPhone]
    B -- speichert Einträge --> C[(localStorage auf dem Gerät)]
    B -- Service Worker --> D[(Offline-Speicher der App-Dateien)]
```

- **Kein Server, kein Konto, keine Datenbank.** GitHub Pages liefert nur die statischen Dateien aus. Deine Einträge liegen im Speicher des Browsers (`localStorage`) auf deinem Gerät und werden nirgendwohin übertragen.
- **Keine Tracker, keine Werbung, keine Analytics.**
- **Externe Verbindung:** Die Schriften (Fraunces, Figtree) werden einmalig von Google Fonts geladen und danach vom Service Worker offline gespeichert. Dabei sieht Google die IP-Adresse. Wer das vermeiden möchte, kann die Schriften lokal einbinden.
- **GitHub** protokolliert wie jeder Webhost Seitenaufrufe (IP-Adresse, Zeitpunkt), sieht aber keine Einträge.
- **Der Code ist öffentlich**, wenn das Repository öffentlich ist. Er enthält keine persönlichen Daten.

### Was wo gespeichert wird

| Schlüssel im `localStorage` | Inhalt |
| --- | --- |
| `lunaria-v1` | deine Einstellungen und alle Tageseinträge |
| `lunaria-partner` | auf dem Gerät des Partners: die Werte aus dem Zyklus-Link |
| `lunaria-lock` | Einstellungen der App-Sperre (Passkey-ID oder gehashte PIN) |

Die Daten hängen an der genauen Adresse der Seite, also an Domain und Pfad. Ändert sich die Adresse, zum Beispiel durch Umbenennen des Repositorys oder eine eigene Domain, startet die App dort leer. Vorher ein Backup herunterladen und danach wieder laden.

---

## Dateien im Repository

| Datei | Zweck |
| --- | --- |
| `index.html` | die komplette App: Oberfläche, Logik, Texte und QR-Code-Generator in einer Datei |
| `manifest.json` | Name, Farben und Symbole für die Installation auf dem Home-Bildschirm |
| `sw.js` | Service Worker: speichert die App-Dateien für den Offline-Betrieb |
| `apple-touch-icon.png` | App-Symbol für iPhone und iPad (180 × 180 px) |
| `icon-192.png`, `icon-512.png` | App-Symbole für Browser und Android |
| `icon-maskable-512.png` | App-Symbol mit Rand für Android-Formen |
| `README.md` | diese Anleitung |

Lunaria hat keine Build-Schritte und keine Abhängigkeiten, die installiert werden müssen.

---

## Installation mit GitHub Pages

1. Auf [github.com](https://github.com) ein Konto anlegen (am besten privat, nicht über den Arbeitgeber).
2. Ein neues Repository anlegen, z. B. `lunaria`. Im kostenlosen Tarif muss es **Public** sein, damit GitHub Pages funktioniert.
3. Im Repository auf **Add file → Upload files** klicken und alle Dateien aus diesem Paket hochladen. Mit **Commit changes** bestätigen.
4. Unter **Settings → Pages** bei „Build and deployment“ als Source **Deploy from a branch**, als Branch **main** und **/ (root)** wählen und speichern.
5. Nach ein bis zwei Minuten erscheint oben der Link, z. B. `https://benutzername.github.io/lunaria/`.

Die App funktioniert nur über `https://`. Die Datei per Doppelklick lokal zu öffnen geht zwar, dann fehlen aber Offline-Modus, Zyklus-Link und App-Sperre.

### Eigene Domain (optional)
Unter **Settings → Pages → Custom domain** lässt sich eine eigene Domain eintragen. Dafür beim Domain-Anbieter einen CNAME-Eintrag auf `benutzername.github.io` anlegen und danach **Enforce HTTPS** aktivieren. Achtung: Mit der neuen Adresse startet Lunaria leer. Vorher ein Backup herunterladen.

---

## Auf dem iPhone installieren

1. Den Link in **Safari** öffnen.
2. Auf das Teilen-Symbol tippen und **Zum Home-Bildschirm** wählen.
3. Lunaria ab jetzt **nur noch über das Symbol auf dem Home-Bildschirm** öffnen.

Warum das wichtig ist:
- Die installierte App startet ohne Safari-Leiste und funktioniert offline.
- Safari löscht Daten von Webseiten, die sieben Tage lang nicht besucht wurden. Für Apps auf dem Home-Bildschirm gilt diese Regel nicht.
- Safari und die App auf dem Home-Bildschirm haben **getrennte Speicher**. Wer abwechselnd beide nutzt, verteilt seine Einträge auf zwei Orte.

Auf dem Mac funktioniert Lunaria in Safari, Chrome oder Edge. In Safari lässt sie sich über **Ablage → Zum Dock hinzufügen** als eigene App ablegen.

---

## Partner-Modus und Zyklus-Link

### Partner-Modus auf dem eigenen Handy
Ganz oben auf der Startseite wechselt der Umschalter zwischen „Für mich“ und „Partner-Modus“. Im Partner-Modus richtet sich die Startseite an den Partner: was gerade im Körper passiert, wie er unterstützen kann und was er lieber lassen sollte. Symptome, Stimmung, Temperatur und Notizen sind ausgeblendet.

### Zyklus-Link für das Handy des Partners
Damit der Partner den Partner-Modus auf seinem eigenen Gerät sieht, gibt es den Zyklus-Link.

```mermaid
sequenceDiagram
    participant Sie as Dein iPhone
    participant Er as iPhone des Partners
    Sie->>Sie: Mehr → Zyklus-Link teilen
    Sie->>Er: QR-Code oder Link per Nachricht
    Er->>Er: speichert die Werte lokal
    loop jeden Tag
        Er->>Er: berechnet Phase, Countdown und Tipps selbst
    end
    Sie->>Er: neuer Link nach jeder neuen Periode
```

**Was im Link steckt:** nur Periodenbeginn, Ø Zykluslänge, Ø Periodendauer, Lebensphase und, falls erkannt, der Tag des Eisprungs im aktuellen Zyklus. Bei Schwangerschaft zusätzlich der erste Tag der letzten Periode. Symptome, Temperaturen und Notizen sind **nicht** enthalten.

**Warum kein Server nötig ist:** Die Werte stehen hinter dem `#` im Link. Diesen Teil einer Adresse schickt der Browser nie an den Server. Die Daten gehen also direkt von Handy zu Handy.

**So richtet der Partner es ein:**
1. Lunaria auf seinem iPhone über Safari öffnen und **zum Home-Bildschirm hinzufügen**.
2. Die App über das Symbol starten.
3. Im Intro auf **Zyklus-Link einfügen** tippen oder später unter **Mehr → Du bist Partner:in?** den erhaltenen Link einfügen und übernehmen.

Der Link kann auch direkt in Safari geöffnet werden. Wegen der getrennten Speicher von Safari und Home-Bildschirm-App ist der Weg über das Einfügen in der installierten App aber der zuverlässigste.

**Aktualisieren:** Beginnt eine neue Periode, zeigt deine Startseite einen Hinweis, den Link erneut zu teilen. Ist der Stand beim Partner älter als ein Zyklus, weist seine App ebenfalls darauf hin.

**Verbindung entfernen:** Auf dem Gerät des Partners unter **Mehr → Verbindung entfernen**.

---

## App-Sperre

Unter **Mehr → App-Sperre** lässt sich Lunaria schützen:

- **Face ID / Touch ID**: nutzt einen Passkey (WebAuthn). Beim Einrichten legt das iPhone dafür einen Eintrag „Lunaria“ im Schlüsselbund an.
- **PIN**: 4 bis 8 Ziffern. Gespeichert wird nur ein gesalzener SHA-256-Hash, nicht die PIN selbst.

Die App sperrt sich beim Start und wenn sie länger als eine Minute im Hintergrund war.

**Grenzen:** Die Sperre schützt vor neugierigen Blicken, wenn jemand dein entsperrtes Handy in der Hand hat. Sie verschlüsselt die gespeicherten Daten nicht. Wer technischen Zugriff auf den Browser-Speicher hat, kann sie umgehen.

**Zugang vergessen?** In den iPhone-Einstellungen unter **Apps → Safari → Erweitert → Website-Daten** die Daten der Seite löschen. Dabei gehen auch die Einträge verloren. Sie lassen sich aus einem Backup wiederherstellen.

---

## Backups

Unter **Mehr → Deine Daten**:

- **Backup herunterladen** speichert alle Einträge und Einstellungen als JSON-Datei. Optional mit Passwort: Dann wird die Datei mit **AES-256-GCM** verschlüsselt, der Schlüssel wird mit PBKDF2 (200.000 Durchläufe, SHA-256) aus dem Passwort abgeleitet. Ohne das Passwort lässt sich ein verschlüsseltes Backup nicht wiederherstellen.
- **Backup laden** übernimmt die Einträge aus einer Backup-Datei. Bestehende Tage werden dabei mit den Daten aus dem Backup überschrieben.

Empfehlung: einmal im Monat ein verschlüsseltes Backup in „Dateien“ oder iCloud Drive ablegen. So lassen sich Daten auch von einem Gerät auf ein anderes übertragen.

---

## Erinnerungen

Eine Web-App kann auf dem iPhone keine zuverlässigen Erinnerungen im Hintergrund senden. Lunaria erstellt deshalb eine **Kalenderdatei (.ics)**, die du in die Kalender-App importierst. Danach erinnert der Kalender, auch wenn Lunaria geschlossen ist.

Unter **Mehr → Erinnerungen** wählbar:
- Periode, einen Tag vorher
- fruchtbares Fenster und Eisprung
- täglich Temperatur messen, zu einer gewählten Uhrzeit
- täglich jedes angelegte Medikament, zur jeweiligen Uhrzeit

Die Datei enthält die nächsten sechs prognostizierten Zyklen. Nach einigen neuen Zyklen die alten Termine löschen und eine neue Datei erzeugen.

Unter **Mehr → Kalender für Partner** gibt es eine Variante nur mit Periode und fruchtbarem Fenster, ohne Erinnerungen. Sie lässt sich auch in einen geteilten iCloud-Kalender importieren.

---

## Updates einspielen

1. Die neue `index.html` (und gegebenenfalls `sw.js`) über **Add file → Upload files** hochladen. Die alten Dateien werden ersetzt.
2. Beim nächsten Öffnen mit Internetverbindung lädt der Service Worker die neue Version im Hintergrund. Sie ist ab dem darauffolgenden Start aktiv.
3. Wurde auch `sw.js` geändert, erscheint oben der Hinweis **„Neue Version verfügbar“**. Ein Tipp auf **Aktualisieren** lädt sie sofort.

Die Einträge bleiben bei Updates erhalten, solange sich die Adresse der Seite nicht ändert.

Wer `index.html` selbst bearbeitet und sicherstellen möchte, dass alle Geräte die neue Version sofort erkennen, ändert in `sw.js` die Konstante `V` (z. B. das Datum).

---

## Wie Lunaria rechnet

- **Periodenbeginn**: der erste Tag mit Blutung (leicht, mittel, stark), vor dem mindestens zwei Tage ohne Blutung liegen. Schmierblutungen zählen nicht als Periodenbeginn.
- **Zykluslänge**: Tage vom Beginn einer Periode bis zum Beginn der nächsten. Für den Durchschnitt zählen die letzten sechs Zyklen zwischen 15 und 60 Tagen. Bis genug Zyklen erfasst sind, gelten die Standardwerte aus der Einrichtung.
- **Prognose**: nächster Periodenbeginn = letzter Beginn + Ø Zykluslänge. Ist dieser Tag überschritten, zeigt Lunaria die Verspätung an.
- **Eisprung**, in dieser Reihenfolge:
  1. **Temperaturanstieg** nach der 3-über-6-Regel: drei Werte über dem höchsten der sechs vorherigen, der dritte mindestens 0,2 °C darüber (oder ein vierter Wert ebenfalls darüber). Der Eisprung wird auf den Tag vor dem ersten erhöhten Wert gelegt. Als gestört markierte Werte werden ignoriert.
  2. **Positiver LH-Test oder Peak**: Eisprung am Folgetag.
  3. **Rechnerisch**: 14 Tage vor dem nächsten Periodenbeginn.
- **Fruchtbares Fenster**: fünf Tage vor dem Eisprung bis einen Tag danach.

Die Auswertung ist bewusst vereinfacht und **nicht** nach den Regeln einer geprüften NFP-Methode wie Sensiplan validiert.

---

## Medizinische Grundlagen und Quellen

Die Texte in Lunaria beruhen auf diesen Quellen:

| Thema | Quelle |
| --- | --- |
| Normwerte des Zyklus (FIGO) | [MSD Manual: Normal Menstrual Parameters](https://www.msdmanuals.com/professional/multimedia/table/normal-menstrual-parameters) |
| Zyklusphysiologie und Hormone | [StatPearls: Physiology, Menstrual Cycle](https://www.ncbi.nlm.nih.gov/books/NBK500020/) |
| Fruchtbares Fenster | [Wilcox et al., BMJ 2000](https://pubmed.ncbi.nlm.nih.gov/11082086/) |
| Symptothermale Methode | [DocCheck Flexikon: Sensiplan](https://flexikon.doccheck.com/de/Sensiplan) |
| PMS und PMDS | [MSD Manual: Prämenstruelles Syndrom](https://www.msdmanuals.com/de/heim/gesundheitsprobleme-von-frauen/menstruationsstörungen-und-anormale-uterusblutungen/prämenstruelles-syndrom-pms) |
| Endometriose | [gesundheit.gv.at: Endometriose](https://www.gesundheit.gv.at/krankheiten/sexualorgane/weibliche-sexualorgane/endometriose) |
| Folsäure | [BfR: Fragen und Antworten zu Folat und Folsäure](https://www.bfr.bund.de/veroeffentlichung/fragen-und-antworten-zu-folat-und-folsaeure/) |
| Gebärmutterhalskrebs-Früherkennung | [G-BA: Programm zur Früherkennung](https://www.g-ba.de/themen/methodenbewertung/erwachsene/krebsfrueherkennung/gebaermutterhalskrebs-screening/) |
| Wechseljahre | [gesund.bund.de: Wechseljahre](https://gesund.bund.de/wechseljahre) |
| Ausbleibende Periode | [MSD Manual: Amenorrhö](https://www.msdmanuals.com/de/profi/gynäkologie-und-geburtshilfe/menstruationsstörungen/amenorrhö) |

Die Hinweise im Gesundheits-Check sind keine Diagnose. Sie sollen helfen einzuschätzen, wann ein Gespräch mit der Frauenärztin oder dem Frauenarzt sinnvoll ist. Bei sehr starker Blutung mit Schwindel oder plötzlichen heftigen Unterbauchschmerzen bei möglicher Schwangerschaft: **Notruf 112**.

---

## Browser-Unterstützung

| Plattform | Unterstützung |
| --- | --- |
| iPhone und iPad (Safari, iOS 16.4 oder neuer) | vollständig, inklusive Home-Bildschirm, Offline-Modus und Face ID |
| Mac (Safari, Chrome, Edge, Firefox) | vollständig; Face ID entspricht hier Touch ID |
| Android (Chrome) | vollständig, Installation über „App installieren“ |
| Windows (Chrome, Edge) | vollständig; App-Sperre über Windows Hello |

Die App-Sperre per Face ID oder Touch ID braucht ein Gerät mit biometrischer Entsperrung. Ohne diese steht die PIN zur Verfügung.

---

## Problemlösung

**Die App startet leer, obwohl ich Einträge hatte.**
Wahrscheinlich wurde sie über einen anderen Weg geöffnet (Safari statt Home-Bildschirm) oder die Adresse hat sich geändert. Die App über das ursprüngliche Symbol öffnen oder ein Backup laden.

**Die neue Version erscheint nicht.**
Die App einmal mit Internetverbindung öffnen, schließen und erneut öffnen. Notfalls in Safari die Seite einmal direkt aufrufen.

**Der QR-Code lässt sich nicht scannen.**
Bildschirmhelligkeit erhöhen oder stattdessen **Link kopieren** bzw. **Teilen** verwenden.

**Der Partner sieht nach dem Öffnen des Links nichts in seiner App.**
Den Link in der installierten App unter **Mehr → Du bist Partner:in?** einfügen (siehe [Partner-Modus und Zyklus-Link](#partner-modus-und-zyklus-link)).

**Face ID lässt sich nicht einrichten.**
Die Seite muss über `https://` laufen und das Gerät Face ID oder Touch ID unterstützen. Alternativ eine PIN verwenden.

**Der Download (Backup, Kalender, Bericht) startet nicht.**
Auf dem iPhone erscheint ein Dialog zum Laden oder Teilen der Datei. In der installierten App kann es helfen, die Seite einmal in Safari zu öffnen.

**Drucken funktioniert nicht.**
Den Bericht stattdessen mit **Als Datei sichern** herunterladen und die Datei in Safari öffnen und drucken oder als PDF sichern.

---

## Häufige Fragen

**Kostet Lunaria etwas?**
Nein. GitHub Pages ist kostenlos, und die App braucht keinen Server.

**Kann ich Lunaria zur Verhütung nutzen?**
Nein. Die App ist nicht als Verhütungsmethode geprüft. Wer hormonfrei verhüten möchte, sollte eine evaluierte Methode wie Sensiplan in einem Kurs lernen.

**Sieht mein Partner meine Symptome oder Notizen?**
Nein. Der Zyklus-Link enthält nur Termine und Durchschnittswerte, und der Partner-Modus blendet alle persönlichen Einträge aus.

**Was passiert, wenn ich mein Handy verliere?**
Die Daten sind nur auf dem Gerät gespeichert. Mit einem Backup lassen sie sich auf einem neuen Gerät wiederherstellen. Ohne Backup sind sie verloren.

**Kann ich iPhone und Mac synchronisieren?**
Nicht automatisch. Über **Backup herunterladen** auf einem Gerät und **Backup laden** auf dem anderen lassen sich die Daten übertragen.

**Warum ist das Repository öffentlich?**
GitHub Pages ist im kostenlosen Tarif nur für öffentliche Repositorys verfügbar. Öffentlich ist dabei nur der Code, nie deine Einträge.

---

## Lizenz

Veröffentlicht unter der [MIT-Lizenz](LICENSE). Der Code darf genutzt, verändert und weitergegeben werden, solange der Copyright-Hinweis erhalten bleibt. Er wird ohne jede Gewährleistung bereitgestellt.

Enthaltene Fremdbibliothek: [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) von Kazuhiko Arase, MIT-Lizenz.
Schriften: [Fraunces](https://fonts.google.com/specimen/Fraunces) und [Figtree](https://fonts.google.com/specimen/Figtree), SIL Open Font License.
