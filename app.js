/* Volo-App RK Seiersberg – App-Kern (Stufe 2)
 * Version siehe APP_VERSION. Keine Daten im Code: alles kommt über die Schnittstelle (config.js).
 */
(function () {
  'use strict';

  const APP_VERSION = '0.24.1';
  // Alle Versionen mit ihren Änderungen, neueste zuerst
  const VERSIONEN = [
    { v: '0.24.1', datum: '2026-12-17', punkte: [
      'Schneller und stabiler im Hintergrund: Speichern wartet nicht mehr auf die FWKO-App, wenn diese gerade langsam ist. Benachrichtigungen gehen an alle Geräte gleichzeitig hinaus.',
      'Bei schwachem Internet öffnet die App schneller (nach wenigen Sekunden aus dem Speicher am Handy, die neue Version kommt beim nächsten Mal).',
      'Ohne Internet heißt es jetzt verständlich „Keine Verbindung“ statt einer englischen Fehlermeldung (auch am iPhone).',
      'Ist der Speicher am Handy voll, lädt die App beim nächsten Start alles frisch, statt alte Daten zu zeigen.',
    ] },
    { v: '0.24.0', datum: '2026-12-16', punkte: [
      'Nur Admin: Kurse, die schon vorbei sind, lassen sich nachtragen (z. B. jemand hatte den Kurs schon vor der App). Im Fenster „Termin zuweisen“ unten „Vergangene Termine anzeigen“ antippen, Termin wählen und gleich angeben, wie es ausgegangen ist.',
      'Der vergangene Termin muss im Terminkatalog stehen (Mehr → Vorlagen & Kataloge → Terminkatalog → „+ Termin“, auch mit vergangenem Datum).',
    ] },
    { v: '0.23.0', datum: '2026-12-16', punkte: [
      'Mehr → Erinnerungen: Jede Karte zeigt jetzt, wann woran erinnert wird und wer es bekommt.',
      'Der Admin stellt das über das Zahnrad rechts oben ein: Zeitpunkte und „Wer bekommt es?“. „Standard“ setzt ein Thema zurück.',
      'Neu einstellbar: wie oft Überfälliges nochmal kommt, DSGVO/KI-Erinnerung, Kursanmeldung, Übungs-Erinnerung (Vortag oder 2 Tage vorher), Aufgaben, Stunden.',
      'Benachrichtigung antippen öffnet direkt das Ziel: eine neue Aufgabe öffnet genau diese Aufgabe. Hat die Morgen-Zusammenfassung nur einen Punkt, öffnet sie die Person, Übung oder Aufgabe.',
      'Stunden: Unter der großen Zahl steht klein die Gesamtsumme mit Übungen.',
      '„Neu aus dem Erstgespräch“ steht unter „Aktuell“ nur noch 24 Stunden. Mit „Gesehen ✓“ verschwindet der Hinweis für dich sofort (auf diesem Handy).',
    ] },
    { v: '0.22.2', datum: '2026-12-16', punkte: [
      'Benachrichtigung antippen öffnet jetzt sicher die richtige Person oder Übung. Ist sie am Handy noch nicht da, holt die App kurz die neuesten Daten („Wird geladen …“) statt „gibt es nicht (mehr)“ zu zeigen.',
    ] },
    { v: '0.22.1', datum: '2026-12-16', punkte: [
      'Hilfe ergänzt: Hat eine Person beim Erstgespräch dem Steckbrief zugestimmt, schickt ihn die FWKO nach der Community noch in die WhatsApp-Gruppe. Hier ändert sich dadurch nichts – „In Ausbildung“ gilt ab der Community.',
    ] },
    { v: '0.22.0', datum: '2026-12-13', punkte: [
      '„In Community aufgenommen“ geht erst, wenn bei der FWKO alle Unterlagen da sind und alles an den Bezirk weitergeleitet ist. Vorher ist der Knopf grau mit Schloss – gleich wie in der FWKO-App.',
      'Interessenten ohne FWKO: „In Community aufgenommen“ erst, wenn alle Punkte vor der Community erledigt sind.',
      'Löscht die FWKO eine Testperson, verschwindet sie auch hier ganz (samt Haken und Terminen).',
    ] },
    { v: '0.21.2', datum: '2026-12-13', punkte: [
      'Großes Profilfoto: Der Schließen-Knopf ist jetzt schmal und dezent, das Foto dafür etwas größer.',
      'Schließen geht weiterhin auch durch Antippen irgendwo auf dem Bild.',
    ] },
    { v: '0.21.0', datum: '2026-12-12', punkte: [
      'Neue FWKO-App der Freiwilligenkoordination: Praktikanten aus dem Erstgespräch kommen jetzt über die FWKO zu uns – mit Profilfoto.',
      'Personenkarte: Abschnitt „Stand bei der FWKO“ – welche Unterlagen da sind (seit wann) und welche fehlen, die zwei Schnupperdienste, ob schon an den Bezirk weitergeleitet und ob die Person in der WhatsApp-Community ist. Nur zum Ansehen.',
      '„FWKO erinnern“ öffnet WhatsApp an die Freiwilligenkoordination mit einem fertigen Text. Die Nummer trägt der Admin unter Mehr → Erinnerungen ein.',
      '„In Community aufgenommen“ geht weiter wie bisher – und wird jetzt auch in der FWKO-App abgehakt. Danach „In Ausbildung“.',
      'Beendet die FWKO eine Person („Kein Interesse mehr“), fragt die App: „Auch hier ausscheiden?“ – Ja oder Nein. Bei Nein zeigt ein oranges Kennzeichen „in FWKO beendet“.',
      'Unter „Aktuell“ neue Hinweise zu Praktikanten: neu aus dem Erstgespräch, alles da, weitergeleitet, seit 3 Wochen unverändert, freigegeben für Dienste.',
    ] },
    { v: '0.20.0', datum: '2026-12-12', punkte: [
      'Dokumente nach Ordnern: Jeder Ordner in Google Drive unter „Dokumente“ ist eine Gruppe, Ordner darin sind Untergruppen. Legt der Admin einen neuen Ordner an, erscheint er automatisch (nach „Liste aktualisieren“).',
      'Gruppen stehen alphabetisch. Eine Nummer vorne im Ordnernamen („1 Vorlagen“) legt die Reihenfolge fest – die App blendet sie aus. Leere Ordner erscheinen erst mit einer PDF.',
      'Unterschriften werden nicht mehr dauerhaft gespeichert: Beim Abschließen legt die App die Anwesenheitsliste als PDF in Drive ab, in der Nacht kommen die einzelnen Unterschrift-Bilder in den Papierkorb. Die PDF bleibt.',
      '„PDF teilen“ schickt genau diese abgelegte Liste. Wird eine Übung danach wieder geöffnet und jemand nachgetragen, bekommt die Liste eine Seite „Nachtrag“.',
    ] },
    { v: '0.19.0', datum: '2026-12-12', punkte: [
      'Aufgaben in Reitern: Unter den Zählern „für mich · vergeben · alle offen · erledigt“ liegen die Reiter „Übung“ und „Allgemein“. Die Zahl im Reiter zeigt, wie viele Aufgaben der gewählten Sicht dort liegen – so bleibt die Liste kurz.',
      '„Übung“ sind Aufgaben, die zu einer Übung gehören, „Allgemein“ alle anderen. Ein roter Kreis am Reiter zeigt überfällige Aufgaben.',
      'Die App merkt sich Zähler und Reiter. Liegt in einem anderen Reiter etwas Überfälliges, öffnet sie beim nächsten Mal diesen.',
      '„+ Aufgabe“ im Reiter „Übung“ schlägt die nächste Übung gleich vor.',
    ] },
    { v: '0.18.0', datum: '2026-12-11', punkte: [
      'Deutlich schnellerer Abgleich: Hat sich nichts geändert, ist er in einem Augenblick fertig. Nach einer Änderung kommt alles mit einer einzigen Anfrage zurück, und die App öffnet sich ohne Warten.',
      'Änderungen der anderen siehst du schneller: Die App gleicht alle 30 Sekunden ab, während einer laufenden Übung alle 15 Sekunden.',
      'Mehrere gleichzeitig: Ändern zwei Personen dieselbe Zeile, bleiben beide Änderungen erhalten, solange es verschiedene Felder sind. Hat jemand genau dasselbe Feld inzwischen geändert, bleibt der neuere Wert (steht im Verlauf als „nicht übernommen“).',
      'QR-Check-in beim Ansturm: Viele Volontäre können gleichzeitig unterschreiben. Ist kurz viel los, versucht es die App von selbst nochmal.',
      'Listen bleiben auch mit vielen Volontären und Übungen flüssig.',
    ] },
    { v: '0.17.1', datum: '2026-12-11', punkte: [
      'Korrektur: „Zuteilen“ reagierte nicht, wenn der Anmeldeschluss des Termins noch offen war (z. B. Block 2). Geht wieder.',
      'Schnellerer Abgleich: Änderungen, die du während eines laufenden Abgleichs machst, gehen gleich danach weg – nicht erst bis zu einer Minute später.',
    ] },
    { v: '0.17.0', datum: '2026-12-11', punkte: [
      'Aktuell: Am Tag vor einer Übung steht sie oben angepinnt mit „Erinnerung schicken“. Nach dem Verschicken wird die Karte grün mit „Erinnerung verschickt“, wer und wann – so schickt niemand doppelt.',
      'Übungen: Eine abgeschlossene Übung lässt sich auch am selben Tag wieder öffnen (Karte antippen → „Ansehen“). „Vergangen“ lässt sich auf- und zuklappen, mit Jahresfilter und „Weitere anzeigen“.',
      'QR-Check-in: Volontäre bestätigen mit den letzten 3 Ziffern ihrer Handynummer – wie beim Zusage-Link. Das eigene Handy kann sich Name und Ziffern merken.',
      'Termin nach dem Anmeldeschluss: Die App fragt, ob die Person sich rechtzeitig angemeldet hat (nur nachgetragen, mit Datum) oder ob es eine Nachmeldung ist. Anmeldedatum und Nachmeldung lassen sich unter „Zuteilung bearbeiten“ ändern.',
      'Übung abschließen: Die App fragt, wer vom Team wirklich da war. Nur diese stehen auf der Anwesenheitsliste und bekommen die Stunden.',
      'Stunden: Das Monats-PDF enthält nur noch die Zusatz-Tätigkeiten. Übungen sind über die Anwesenheitsliste gebucht und stehen in der App nur zur Info, mit Hinweis, wenn eine Liste noch nicht versendet ist.',
    ] },
    { v: '0.16.0', datum: '2026-12-09', punkte: [
      'PIN ändern: Unter Mehr → Mein Gerät → „PIN ändern“ gibst du die aktuelle PIN ein und legst eine neue fest. Die neue PIN gilt nur auf diesem Handy.',
      'Aufgaben: „Für wen?“ ist jetzt eine Auswahlliste – du oben, darunter alle anderen nach Namen sortiert.',
    ] },
    { v: '0.15.1', datum: '2026-12-07', punkte: [
      'Übung: Die Namen unter „Antippen, wer da ist“ stehen in Gruppen zum Auf- und Zuklappen: „Zugesagt“, „Keine Antwort“ und „Abgesagt“ – rechts die Anzahl.',
      'Volontäre nach Kurs-Terminen: Jeder Termin lässt sich auf- und zuklappen, rechts steht die Anzahl der Personen. Datum, Anmeldeschluss und „x von y angemeldet“ bleiben im Kopf sichtbar.',
    ] },
    { v: '0.15.0', datum: '2026-12-07', punkte: [
      'Volontäre: „Nach Kurs-Terminen“ steht jetzt ganz oben in der Auswahl „Sortieren“. Der nächste Termin ist gelb hinterlegt.',
      'Anwesenheitsliste (PDF): Kursleiter, Team und Volontäre stehen alle in der Liste – Kursleiter zuerst, dann das Team, dann die Volontäre. Der Kursleiter steht weiter auch oben im Kopf.',
      'Zusage-Link: Volontäre wählen ihren Namen aus einer Auswahlliste (nach Vorname sortiert).',
      'QR-Check-in: Namen gruppiert nach „Zugesagt“, „Keine Antwort“ und „Abgesagt“, zum Auf- und Zuklappen.',
      'Freie Texte (Kommentar, Bemerkung, Thema …) werden immer als Text gespeichert – z. B. „11.12.“ wird nicht mehr zu einem Datum, „- später“ nicht mehr zu einem Tabellenfehler.',
    ] },
    { v: '0.14.0', datum: '2026-12-07', punkte: [
      'Volontäre: Neue oberste Auswahl „Nach Kurs-Terminen“ – zeigt je Kurs, Übungstag und Prüfung, wer zugeteilt ist und wer schon angemeldet ist.',
      'Der nächste Termin ist farbig hervorgehoben. Wer keinem kommenden Termin zugeteilt ist, steht unten unter „Ohne Termin“.',
      'Zusage-Link: Eine Antwort lässt sich wieder ändern (z. B. von „Ich komme“ auf „Ich komme nicht“). Vorher kam eine Fehlermeldung der Tabelle.',
    ] },
    { v: '0.13.0', datum: '2026-12-04', punkte: [
      '„Dokumente“ ist jetzt ein eigener Punkt direkt unter „Mehr“ – ohne Umweg über „Hilfe“.',
      'Die Dokumente sind in drei Gruppen sortiert: Vorlagen, Erstgespräch und Allgemein. Antippen klappt eine Gruppe auf oder zu, die App merkt sich das.',
      'Kompaktere Liste: Zeile antippen öffnet das PDF, der Pfeil rechts sendet es weiter.',
    ] },
    { v: '0.12.0', datum: '2026-12-04', punkte: [
      'Verbindung zur Tablet-App (Doks): Wer beim Erstgespräch „Praktikum: Ja“ angibt, erscheint nach dem Senden automatisch als Interessent – mit Kurzinfo „Erstgespräch TT.MM.“.',
      'Admin und Übungsleiter bekommen dazu sofort eine Benachrichtigung (Mehr → Erinnerungen: „Neu aus dem Erstgespräch“).',
      'Aus dem Testmodus der Tablet-App kommen Testeinträge: gelbes Kennzeichen „Test“, keine Erinnerungen, nicht im Bericht, nicht in Anwesenheitsliste und Export.',
      'Testeinträge lassen sich auf der Personenkarte mit „Testeintrag löschen“ entfernen – auch mit Terminen und Anwesenheiten, mit „Rückgängig“.',
    ] },
    { v: '0.11.0', datum: '2026-12-02', punkte: [
      'Verbindung zur neuen FWKO-App (Freiwilligenkoordination): Praktikanten aus dem Erstgespräch erscheinen automatisch als Interessenten – mit dem Stand von Dokumenten und Schnupperdiensten.',
      'Diese Haken pflegt die Freiwilligenkoordination; in der Volo-App sind sie nur zum Ansehen.',
      'Sobald die FWKO die Unterlagen an die Bezirksstelle weitergeleitet hat, steht die Person hier auf „In Ausbildung“. Unter „Aktuell“ erinnert die App, sie in die Community aufzunehmen.',
    ] },
    { v: '0.10.0', datum: '2026-12-02', punkte: [
      '„Einstellungen“ heißt jetzt „Mehr“ – mit neuem Symbol und Bereichen: Mein Gerät, Übungen, Erinnerungen, Vorlagen & Kataloge, Auswertungen, Team, Hilfe.',
      'Übungen: Standardzeit und Hinweis „nicht versendet“ direkt in der App einstellbar (Admin und Übungsleiter).',
      'Benachrichtigungen: Der Admin legt die Uhrzeit der Morgen-Zusammenfassung fest und welche Rolle woran erinnert wird.',
      'Telefon: Flagge und Vorwahl links, Nummer rechts – wird beim Tippen nach Landesbrauch gruppiert.',
    ] },
    { v: '0.9.0', datum: '2026-12-02', punkte: [
      'Bestehende Einträge bleiben erhalten: Gesperrte, gelöschte oder Nur-Lesen-Nutzer bleiben in Übung, Tätigkeit und Aufgabe stehen (mit Zusatz) und werden beim Speichern nicht mehr überschrieben.',
      'Übung: Wer Kursleiter ist, wird im Team automatisch angehakt. Neu: „Kopieren“ legt dieselbe Übung eine Woche später an.',
      'Abgeschlossene Übung: „Wieder öffnen“ mit Rückfrage, Versand-Vermerk lässt sich zurücknehmen.',
      'Volontäre: Warnung bei gleichem Namen, Fehleinträge ohne Termine und Anwesenheit lassen sich löschen.',
      'Telefonnummer mit Land (Standard Österreich) und einheitlicher Schreibweise, z. B. +43 664 1234567.',
      'Nutzerkonten: Vor- und Nachname sind Pflicht, Namen lassen sich korrigieren.',
      'Suche über alles (Lupe oben), Stunden als Excel-Datei (CSV), Hinweis für Nur-Lesen-Rollen, Übersicht wartender Änderungen, kurze Einführung je Rolle.',
    ] },
    { v: '0.8.0', datum: '2026-12-01', punkte: [
      'Neue Rolle „Support“: Übungen anlegen und ausschicken, Anwesenheit, Aufgaben und eigene Stunden – Volontärsdaten bleiben unverändert.',
      'Rollen klar getrennt: Hospitant schaut nur zu, Ortsstellenleitung bekommt zusätzlich den Bericht.',
      'Bericht (Einstellungen → Bericht): Jahresübersicht zu Volontären, Kursen, Prüfungen, Übungen und Stunden des Teams, als PDF teilbar.',
      'Stunden aus Übungen: Beim Bearbeiten einer Übung wählst du, wer vom Team dabei war. Diese Stunden zählen in Monatsübersicht, PDF und Statistik mit.',
      'Abgelehnte Änderungen blockieren den Abgleich nicht mehr.'] },
    { v: '0.7.1', datum: '2026-12-01', punkte: [
      'Volontäre: Die Kurzinfo steht jetzt in einer eigenen Zeile unter dem Namen und wird auch bei Interessenten und Abwesenden angezeigt.'] },
    { v: '0.7.0', datum: '2026-11-30', punkte: [
      'Nutzerkonten lassen sich jetzt auch löschen, nicht nur sperren, und die Rolle nachträglich ändern.',
      'Neue Rolle „Hospitant“ für neue Team-Kollegen: sieht alles und schaut mit, ändert nichts.',
      'Einladung mit Installationsanleitung für iPhone und Android; der Code lässt sich auch direkt in der App eingeben.',
      'Die Zahl bei „Aktuell“ in der unteren Leiste wird wieder vollständig angezeigt.',
      'Neues App-Symbol: gleiches Logo wie die Volo-Doks-App, mit Personen statt Dokument.',
      'Aufgaben löschen ohne Rückfrage, dafür mit „Rückgängig“.',
      'Abwesenheit direkt auf der Personenkarte bearbeiten oder entfernen (auch unter „Bearbeiten“).',
      'Einheitlicher Stil: Bearbeiten durch Antippen der Zeile (Stift als Hinweis), Rückfragen im App-Fenster, Löschen immer in roter Schrift und mit „Rückgängig“, Filter überall als Auswahllisten.',
      'Getestet mit absichtlicher Fehlbedienung: Eingaben bleiben bei Hinweisen erhalten, Doppeltipp löst nichts darunter aus, schmale Handys mit großer Schrift laufen nicht mehr über.',
      'Meldungen einheitlich und gut lesbar: Bestätigungen hell, Hinweise gelb, mit „Rückgängig“ hell mit Knopf.',
      'Mehr nachträglich änderbar: Tätigkeiten, Aufgaben und Zuteilungen löschen, Personen wieder aufnehmen und Ende korrigieren, Zusagen selbst eintragen, „übermittelt“ zurücknehmen, Datum beim Abhaken ändern.',
      'Übungen: lange drücken (oder „Auswählen“) für Mehrfachauswahl und gemeinsames Löschen.',
      'Eigene Nachrichtenvorlagen mit Kategorie und Textbausteinen, auswählbar beim Erinnern und bei der Einladung.'] },
    { v: '0.6.1', datum: '2026-11-30', punkte: [
      'Dokumente / Anleitungen: PDFs öffnen sich direkt in der App (mit Zoom). Alternativ im PDF-Reader des Handys öffnen oder senden.',
      'Das „?“ in jedem Bereich öffnet das passende Kapitel der App-Anleitung.'] },
    { v: '0.6.0', datum: '2026-11-30', punkte: [
      'Einstellungen → Anleitungen & Dokumente: Leitfaden und Anleitungen öffnen und an Volontäre schicken (z. B. per WhatsApp).',
      'Einstellungen → Anleitung der App: alle Funktionen Schritt für Schritt.',
      'Einstellungen → Versionen: alle Neuerungen seit der ersten Version.'] },
    { v: '0.5.1', datum: '2026-11-30', punkte: [
      'Statistik der Stunden: Monate, Verlauf, Anteil je Person, Jahresvergleich, häufigste Tätigkeiten, Tabelle.',
      'Die heutige Übung steht ganz oben (in „Aktuell“ und unter „Übung“).',
      'Übungen lassen sich löschen.',
      'Status bei Kurs und Prüfung: nur noch ein dezenter Hinweis.',
      'Datumswerte verrutschen nicht mehr durch unterschiedliche Zeitzonen.'] },
    { v: '0.5.0', datum: '2026-11-30', punkte: [
      'Push-Benachrichtigungen: morgendliche Zusammenfassung (Fristen, Anmeldeschlüsse, Ergebnisse, Übung morgen/heute, offene Listen, Stunden am Monatsanfang).',
      'Neue Aufgaben werden sofort gemeldet.'] },
    { v: '0.4.1', datum: '2026-11-30', punkte: [
      'Interne Dringlichkeit: DSGVO/KI vor Kursen und Prüfung vor Uniform.',
      '„Aktuell“ mit dezenten Zählern und Auswahllisten für Bereich und Sortierung.',
      'Aufgaben mit Zählern und Hinweis beim Start, wenn dir jemand etwas zugewiesen hat.',
      'Volontäre sortieren: Dringlichkeit, Name, Fortschritt, dabei seit, Anwesenheit.'] },
    { v: '0.4.0', datum: '2026-11-30', punkte: [
      '„Aktuell“ neu: Überfällig · Diese Woche · Später, Filter und Sortierung.',
      'Aufgaben als eigener Bereich, nachträglich bearbeitbar.',
      'Erinnern an mehrere Punkte auf einmal (Sammel-Erinnerung).',
      'Termine aus der alten Tabelle mit „Termin korrigieren“ ersetzen.',
      '„Zurück“ führt immer zur vorherigen Seite.',
      '„Übung“ statt „Abend“.'] },
    { v: '0.3.2', datum: '2026-11-30', punkte: [
      'Offene Fenster scrollen nicht mehr den Hintergrund mit.',
      '„Angemeldet“ durchgehend blau.',
      'Erinnerungstexte passen wieder zum gewählten Punkt, Nachrichtenvorlagen sind bearbeitbar.',
      'Stunden mehrerer Personen als ein gemeinsames PDF.',
      'Updates kommen sofort aufs Handy.'] },
    { v: '0.3.1', datum: '2026-11-30', punkte: [
      'Termine im Katalog nachträglich bearbeiten.',
      'Keine internen Bezeichnungen („Übernahme 2026“) mehr in Nachrichten.'] },
    { v: '0.3.0', datum: '2026-11-30', punkte: [
      'Zu-/Absage-Link für Übungen, Erinnerung am Vortag.',
      'QR-Check-in mit Unterschrift am eigenen Handy.',
      'PDF der Anwesenheitsliste und der Stunden, Versand über Outlook.',
      'Kurs- und Prüfungsstatus direkt umschalten.',
      '„Plan schicken“, Themenplan, Anwesenheitsverlauf.',
      'Sichtbares Antippen, Einstellungen in der unteren Leiste, kompaktere Liste, Scrollposition bleibt erhalten.'] },
    { v: '0.2.0', datum: '2026-11-30', punkte: [
      'Erste Version: Aktuell, Volontäre mit Personenkarte, Übung mit Unterschrift, Stunden, Aufgaben im Team, Verlauf.',
      'Anmeldung per Einladungslink und PIN, Nutzerkonten mit Rollen.',
      'Funktioniert ohne Internet, Abgleich sobald wieder Netz da ist.',
      'Nächtliche Sicherung der Tabelle.'] },
  ];
  const NEU_IN_VERSION = VERSIONEN[0].punkte;
  const LS_PUB = 'volo.pub.ich';
  const LS = { gesehen: 'volo.gesehen', server: 'volo.server', stand: 'volo.stand', voll: 'volo.voll', queue: 'volo.queue', auth: 'volo.auth', pin: 'volo.pin', schrift: 'volo.schrift', version: 'volo.version', sync: 'volo.sync', fehler: 'volo.fehler' };
  const SCHLUESSEL = { Taetigkeit_Personen: ['Taetigkeit_ID', 'Nutzer_ID'] };
  const ARTEN = ['Block 1', 'Block 2', 'Übungstag', 'Prüfung'];
  const ERFOLG = { 'Block 1': ['teilgenommen', 'bestanden'], 'Block 2': ['teilgenommen', 'bestanden'], 'Übungstag': ['teilgenommen', 'bestanden'], 'Prüfung': ['bestanden'] };
  const KURZ = { 'DSGVO/KI-Schulung': 'DSGVO/KI', 'Uniform bestellt': 'Uniform', 'Schnupperdienste': 'Schnupperdienste', 'Lichtbildausweis': 'Ausweis', 'Letztes Zeugnis': 'Zeugnis', 'Strafregisterbescheinigung': 'Strafregister', 'Ärztliches Attest': 'Attest' };
  const SYM = { ok: '✓', reg: '✓', due: '!', miss: '✕', open: '–' };
  const PRIO = { miss: 0, due: 1, open: 2, reg: 3, ok: 4 };
  const GRUENDE = ['Kein Interesse', 'Zeitmangel', 'Umzug', 'Sonstiges'];
  const WOCHENTAG = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const MONATE = ['Jänner', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

  const DATUM_FELDER = ['Datum', 'Beginn', 'Ende', 'Anmeldeschluss', 'Community_Eintritt', 'Daten_weitergeleitet', 'Ende_am', 'Abwesend_von', 'Abwesend_bis', 'Erledigt_am', 'Angemeldet_am', 'Abgeschlossen_am', 'Exportiert_am', 'Faellig_am', 'Uebermittelt_am'];
  const $app = document.getElementById('app');
  const S = {
    server: null, daten: null, idx: null, queue: [], fehlerOps: [], auth: null, online: navigator.onLine,
    syncing: false, letzterSync: null, syncFehler: '', entsperrt: false, modal: null, toastText: '',
    filter: { ausb: false, int: false, offen: false, suche: '' }, akt: null, aktAlle: false, monat: '', stdPerson: '', aufgabenTab: lade('volo.aufg.sicht', 'meine'), aufgBereich: lade('volo.aufg.reiter', 'uebung'), aufgEinstieg: true,
    histJahr: '', histWh: false, verlaufFilter: '', pinEingabe: '', pinErst: '', pinFehler: 0, einladung: '', pub: null,
  };
  const STATUS_TEXT = { offen: 'Offen', angemeldet: 'Angemeldet', teilgenommen: 'Teilgenommen', bestanden: 'Bestanden', 'nicht bestanden': 'Nicht bestanden', verpasst: 'Verpasst', verschoben: 'Verschoben' };

  // ── Hilfsfunktionen ──────────────────────────────────────────
  function esc(v) {
    return String(v === null || v === undefined ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function lade(k, std) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : std; } catch (e) { return std; } }
  function speichere(k, v, still) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { if (!still) toast('Speicher am Gerät voll oder gesperrt.'); return false; } }
  function pad(n) { return String(n).padStart(2, '0'); }
  function isoDatum(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function heute() { return isoDatum(new Date()); }
  function jetztIso() { const d = new Date(); return isoDatum(d) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()); }
  function alsDatum(s) { const m = String(s || '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
  function addTage(s, n) { const d = alsDatum(s); if (!d) return ''; d.setDate(d.getDate() + n); return isoDatum(d); }
  function tageBis(s) { const d = alsDatum(s); if (!d) return null; return Math.round((d - alsDatum(heute())) / 86400000); }
  function kurz(s) { const d = alsDatum(s); return d ? pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' : ''; }
  function lang(s) { const d = alsDatum(s); return d ? pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear() : ''; }
  function wochentag(s) { const d = alsDatum(s); return d ? WOCHENTAG[d.getDay()] : ''; }
  function zeitstempel(s) { const m = String(s || '').match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/); return m ? m[3] + '.' + m[2] + '.' + m[1] + (m[4] ? ' ' + m[4] + ':' + m[5] : '') : ''; }
  function wann(frist) {
    const t = tageBis(frist);
    if (t === null) return 'jetzt';
    if (t < 0) return 'über­fällig';
    if (t === 0) return 'Heute';
    if (t === 1) return 'Morgen';
    if (t < 7) return wochentag(frist);
    return kurz(frist);
  }
  function uid(p) { return p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function zahl(v) { const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? 0 : n; }
  function stundenText(n) { return (Math.round(n * 100) / 100).toLocaleString('de-AT') + ' h'; }
  function minuten(hhmm) { const m = String(hhmm || '').match(/^(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : null; }
  async function sha256(text) {
    try {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    } catch (e) {
      let h = 0; for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) | 0; return 'x' + h;
    }
  }
  // ── Telefonnummern: Flagge + Vorwahl, Nummer je Land gruppiert ──
  const LAENDER = [['AT', 'Österreich', '43', '664 123 45 67'], ['DE', 'Deutschland', '49', '151 2345 6789'], ['CH', 'Schweiz', '41', '79 123 45 67'], ['IT', 'Italien', '39', '333 123 4567'],
    ['SI', 'Slowenien', '386', '31 123 456'], ['HR', 'Kroatien', '385', '91 123 4567'], ['HU', 'Ungarn', '36', '30 123 4567'], ['SK', 'Slowakei', '421', '901 123 456'], ['CZ', 'Tschechien', '420', '601 123 456']];
  function flagge(k) { return k === 'XX' ? '🌐' : String.fromCodePoint.apply(null, k.split('').map((c) => 0x1F1E6 + c.charCodeAt(0) - 65)); }
  function gruppiert(d, teile) { const o = []; let i = 0; teile.forEach((n) => { if (i < d.length) { o.push(d.slice(i, i + n)); i += n; } }); if (i < d.length) o.push(d.slice(i)); return o.join(' '); }
  // National ohne führende 0 → Gruppen nach Landesbrauch
  function telGruppen(k, d) {
    if (k === 'AT') { const v = d.charAt(0) === '1' ? 1 : /^(6[5-9]\d|316|512|662|732|463)/.test(d) ? 3 : 4; const r = d.slice(v); return (d.slice(0, v) + ' ' + (r.length === 7 ? gruppiert(r, [3, 2, 2]) : gruppiert(r, [3, 3, 3]))).trim(); }
    if (k === 'DE') { const v = /^1[5-7]/.test(d) ? 3 : /^(30|40|69|89)/.test(d) ? 2 : 4; return (d.slice(0, v) + ' ' + gruppiert(d.slice(v), [4, 4])).trim(); }
    if (k === 'CH') return gruppiert(d, [2, 3, 2, 2]);
    if (k === 'IT') return gruppiert(d, [3, 3, 4]);
    if (k === 'SI') return gruppiert(d, [2, 3, 3]);
    if (k === 'HR' || k === 'HU') return gruppiert(d, [2, 3, 4]);
    if (k === 'XX') return gruppiert(d, [3, 3, 3, 3]);
    return gruppiert(d, [3, 3, 3]);
  }
  function telNational(k, eingabe) { let d = String(eingabe || '').replace(/[^0-9]/g, ''); if (k !== 'IT' && k !== 'XX') d = d.replace(/^0+/, ''); return d; }
  // Gespeicherten Wert zerlegen: { land, nr (gruppiert, ohne Vorwahl) }
  function telZerlegen(t) {
    const z = String(t || '').trim().replace(/[^0-9+]/g, '').replace(/^00/, '+');
    if (!z) return { land: 'AT', nr: '' };
    if (z.charAt(0) === '+') {
      const d = z.slice(1);
      const l = LAENDER.filter((x) => d.indexOf(x[2]) === 0).sort((a, b) => b[2].length - a[2].length)[0];
      if (!l) return { land: 'XX', nr: '+' + d };
      return { land: l[0], nr: telGruppen(l[0], telNational(l[0], d.slice(l[2].length))) };
    }
    return { land: 'AT', nr: telGruppen('AT', telNational('AT', z)) };
  }
  // Ergebnis: { ok, wert, fehler }
  function telFormat(land, eingabe) {
    const roh = String(eingabe || '').trim();
    if (!roh) return { ok: true, wert: '' };
    if (/^(\+|00)/.test(roh.replace(/\s/g, ''))) { const t = telZerlegen(roh); if (t.land !== 'XX') { land = t.land; eingabe = t.nr; } else { const d = roh.replace(/[^0-9]/g, '').replace(/^00/, ''); return d.length >= 7 && d.length <= 15 ? { ok: true, wert: '+' + roh.replace(/^\s*(\+|00)\s*/, '').replace(/[^0-9 ]/g, '').replace(/\s+/g, ' ').trim() } : { ok: false, fehler: 'Telefonnummer ungültig – bitte prüfen.' }; } }
    if (land === 'XX') return { ok: false, fehler: 'Bei „Anderes Land“ bitte die Nummer mit + und Ländervorwahl eingeben.' };
    const l = LAENDER.find((x) => x[0] === land) || LAENDER[0];
    const d = telNational(l[0], eingabe);
    if (d.length < 5 || d.length > 13) return { ok: false, fehler: 'Telefonnummer ungültig – bitte prüfen (zu ' + (d.length < 5 ? 'kurz' : 'lang') + ').' };
    return { ok: true, wert: '+' + l[2] + ' ' + telGruppen(l[0], d) };
  }
  function telLandKnopf(k) { const l = LAENDER.find((x) => x[0] === k); return '<span class="tel-flagge" aria-hidden="true">' + flagge(k) + '</span><span class="tel-vw">' + (l ? '+' + l[2] : '+…') + '</span><span class="tel-pfeil" aria-hidden="true">▾</span>'; }
  function telefonFeld(wert) {
    const t = telZerlegen(wert), l = LAENDER.find((x) => x[0] === t.land);
    return '<div class="feld">Telefon<div class="tel-zeile"><input type="hidden" name="Tel_Land" id="tel-land" value="' + t.land + '">' +
      '<button type="button" class="tel-land" data-act="tel-land-auf" aria-label="Land wählen" aria-haspopup="listbox">' + telLandKnopf(t.land) + '</button>' +
      '<input name="Telefon" id="tel-nr" type="tel" inputmode="tel" value="' + esc(t.nr) + '" placeholder="' + esc(l ? l[3] : '+48 123 456 789') + '" autocomplete="off">' +
      '<div class="tel-liste" id="tel-liste" role="listbox" hidden>' + LAENDER.map((x) => '<button type="button" role="option" data-act="tel-land" data-k="' + x[0] + '"><span class="tel-flagge">' + flagge(x[0]) + '</span><span class="tel-vw">+' + x[2] + '</span><span class="klein">' + esc(x[1]) + '</span></button>').join('') +
      '<button type="button" role="option" data-act="tel-land" data-k="XX"><span class="tel-flagge">' + flagge('XX') + '</span><span>Anderes Land (mit + eingeben)</span></button></div></div>' +
      '<div class="klein" id="tel-vorschau">' + esc(telVorschau(t.land, t.nr)) + '</div></div>';
  }
  function telVorschau(land, nr) { if (!String(nr || '').trim()) return ''; const r = telFormat(land, nr); return r.ok ? 'Wird gespeichert als ' + r.wert : r.fehler; }
  function telefonWa(t) {
    let n = String(t || '').replace(/[^0-9+]/g, '');
    if (!n) return '';
    if (n.startsWith('+')) n = n.slice(1);
    else if (n.startsWith('00')) n = n.slice(2);
    else if (n.startsWith('0')) n = '43' + n.slice(1);
    return n;
  }
  const TOAST_HINWEIS = /^(Es gibt schon|Telefonnummer|Bei „Anderes|Den Namen|Nicht möglich|PDF nicht|Keine |Kein |Bitte |Falsche|Die PINs|Die Ziffern|Höchstens|Anmeldeschluss vorbei|Das Ende|Der Anmeldeschluss|Der Text|Bei „Sonstiges|„bis“|Dafür braucht|Für |Deine Rolle|Dieses Gerät|Dieses Handy|Teilen nicht|Kopieren nicht|Speicher|Eine Änderung war|Zu viele|Mindestens|Ungültig|Die Stunden|Gespeichert\. Teilen)/;
  let toastTimer = null;
  function toast(text, knopf, fn, art) {
    S.toastText = text;
    let el = document.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.setAttribute('role', 'status'); document.body.appendChild(el); }
    // Einheitliche Arten: Bestätigung (hell), Hinweis/Fehler (gelb), mit Aktion (hell + Knopf)
    if (!art) art = knopf ? 'aktion' : TOAST_HINWEIS.test(text) ? 'hinweis' : 'dezent';
    el.className = 'toast t-' + art;
    el.textContent = text;
    if (knopf && fn) {
      const b = document.createElement('button');
      b.className = 'toast-knopf'; b.textContent = knopf;
      b.addEventListener('click', () => { el.remove(); fn(); });
      el.appendChild(b);
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.remove(); }, knopf ? 6500 : art === 'hinweis' ? 4500 : 2200);
  }

  // ── Icons ────────────────────────────────────────────────────
  const ICON = {
    haus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    leute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17.5 14.5c2 .3 3.5 1.9 4 4.5"/></svg>',
    kalender: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M9 15l2 2 4-4"/></svg>',
    uhr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    haken: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/></svg>',
    balken: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 20V11M12 20V5M19 20v-6"/></svg>',
    mehr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><circle cx="17" cy="17" r="1.6"/><path d="M17 12.8v1.3M17 19.9v1.3M12.8 17h1.3M19.9 17h1.3M14 14l.9.9M19.1 19.1l.9.9M14 20l.9-.9M19.1 14.9l.9-.9"/></svg>',
    zahnrad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    menue: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    zurueck: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    lupe: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#555" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    schloss: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="none" stroke="#1D6B34" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9.5 9.5c.3 1.8 2.2 3.8 4 4.2l1-1 1.8.8"/></svg>',
    tel: '<svg viewBox="0 0 24 24" fill="none" stroke="#1F4E8C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    teilen: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3"/><path d="M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>',
    stift: '<svg viewBox="0 0 24 24" fill="none" stroke="#555" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
  };

  // ── Daten: Server-Stand + Warteschlange ─────────────────────
  function leer() {
    return { Personen: [], Anforderungen: [], Erledigungen: [], Termine: [], Zuteilungen: [], Uebungsabende: [], Anwesenheiten: [], Taetigkeiten: [], Taetigkeit_Personen: [], Vorlagen: [], Aufgaben: [], Zusagen: [], Einstellungen: [], Nutzer: [], Protokoll: [] };
  }
  function schluessel(blatt) { return SCHLUESSEL[blatt] || ['ID']; }
  function passt(blatt, a, b) { return schluessel(blatt).every((k) => String(a[k]) === String(b[k])); }

  function anwenden(daten, op) {
    const liste = daten[op.blatt] || (daten[op.blatt] = []);
    if (op.typ === 'upsert') {
      const i = liste.findIndex((r) => passt(op.blatt, r, op.row));
      if (i >= 0) liste[i] = Object.assign({}, liste[i], op.row, { _wartet: true });
      else liste.push(Object.assign({ Angelegt_am: op.ts, Angelegt_von: S.auth ? S.auth.ich.Name : '' }, op.row, { _wartet: true }));
    } else if (op.typ === 'delete') {
      const i = liste.findIndex((r) => passt(op.blatt, r, op.row));
      if (i >= 0) liste.splice(i, 1);
    } else if (op.typ === 'signatur') {
      const l = daten.Anwesenheiten || [];
      const i = l.findIndex((r) => r.ID === op.anwesenheitId);
      if (i >= 0) l[i] = Object.assign({}, l[i], { Unterschrift_Datei: 'lokal', _wartet: true });
    }
  }

  // Reine Datumsfelder immer als JJJJ-MM-TT (ältere Einträge können eine Uhrzeit mitbringen). Seit 0.18.0 einmal beim Empfang.
  function normalisieren(d) {
    if (!d) return d;
    Object.keys(d).forEach((k) => (d[k] || []).forEach((r) => DATUM_FELDER.forEach((f) => { if (typeof r[f] === 'string' && r[f].length > 10 && /^\d{4}-\d{2}-\d{2}T/.test(r[f])) r[f] = r[f].slice(0, 10); })));
    return d;
  }
  function aufbauen() {
    // Seit 0.18.0: keine Komplettkopie aller Daten bei jedem Antippen. Blätter ohne wartende Änderung werden geteilt,
    // nur Blätter mit wartenden Änderungen kopiert. Zeilen werden nie verändert, sondern ersetzt.
    const basis = S.server || leer();
    const d = {};
    Object.keys(basis).forEach((k) => { d[k] = basis[k] || []; });
    Object.keys(leer()).forEach((k) => { if (!d[k]) d[k] = []; });
    const kopiert = {};
    S.queue.forEach((op) => {
      const b = op.typ === 'signatur' ? 'Anwesenheiten' : op.blatt;
      if (!kopiert[b]) { d[b] = (d[b] || []).slice(); kopiert[b] = true; }
      anwenden(d, op);
    });
    S.daten = d;
    // Nachschlage-Verzeichnisse: statt für jede Zeile ganze Tabellen zu durchsuchen
    const idx = { person: {}, termin: {}, nutzer: {}, abend: {}, taet: {}, zutPerson: {}, zutTermin: {}, anwAbend: {}, anwPerson: {}, erl: {}, zusage: {}, zutId: {}, anwId: {}, erlId: {} };
    const dazu = (m, k, v) => { (m[k] || (m[k] = [])).push(v); };
    d.Personen.forEach((p) => { idx.person[p.ID] = p; });
    d.Termine.forEach((t) => { idx.termin[t.ID] = t; });
    d.Nutzer.forEach((n) => { idx.nutzer[n.ID] = n; });
    d.Uebungsabende.forEach((a) => { idx.abend[a.ID] = a; });
    d.Taetigkeiten.forEach((t) => { idx.taet[t.ID] = t; });
    d.Zuteilungen.forEach((z) => { dazu(idx.zutPerson, z.Person_ID, z); dazu(idx.zutTermin, z.Termin_ID, z); if (!idx.zutId[z.ID]) idx.zutId[z.ID] = z; });
    d.Anwesenheiten.forEach((w) => { dazu(idx.anwAbend, w.Abend_ID, w); dazu(idx.anwPerson, w.Person_ID, w); if (!idx.anwId[w.ID]) idx.anwId[w.ID] = w; });
    d.Erledigungen.forEach((e) => { const k = e.Person_ID + '|' + e.Anforderung_ID; if (e.Erledigt_am && !idx.erl[k]) idx.erl[k] = e; if (!idx.erlId[e.ID]) idx.erlId[e.ID] = e; });
    d.Zusagen.forEach((z) => { const k = z.Abend_ID + '|' + z.Person_ID; if ((z.Antwort === 'ja' || z.Antwort === 'nein') && !idx.zusage[k]) idx.zusage[k] = z; });
    S.idx = idx;
  }
  function anwVonAbend(id) { return (S.idx.anwAbend[id] || []).slice(); }
  function anwVonPerson(id) { return (S.idx.anwPerson[id] || []).slice(); }
  function zutVonPerson(id) { return (S.idx.zutPerson[id] || []).slice(); }
  function zutVonTermin(id) { return (S.idx.zutTermin[id] || []).slice(); }

  // Rollen: wer darf was. „Nur ansehen“-Rollen sehen alles, ändern aber nichts.
  const ROLLEN = [
    ['Admin', 'Alles, dazu Nutzerkonten verwalten'],
    ['Übungsleiter', 'Kursleitung: alles eintragen und ändern'],
    ['Support', 'Mitglied im Team: Übungen anlegen und ausschicken, Anwesenheit, Aufgaben, eigene Stunden. Keine Volontärsdaten ändern'],
    ['Hospitant', 'Neu im Team: sieht alles und schaut zu, ändert nichts'],
    ['Ortsstellenleitung', 'Sieht alles und bekommt Berichte, ändert nichts'],
  ];
  const NUR_LESEN = ['Ortsstellenleitung', 'Hospitant'];
  // Was jede Rolle schreiben darf ('*' = alles); die Schnittstelle prüft dasselbe noch einmal
  const RECHTE = { Admin: '*', 'Übungsleiter': '*', Support: ['Uebungsabende', 'Anwesenheiten', 'Zusagen', 'Aufgaben', 'Taetigkeiten', 'Taetigkeit_Personen'] };
  const BEREICH_BLATT = { uebung: 'Uebungsabende', aufgaben: 'Aufgaben', stunden: 'Taetigkeiten' };
  function rollenText(r) { const x = ROLLEN.find((y) => y[0] === r); return x ? x[1] : ''; }
  function darfBlatt(b) { const r = S.auth && RECHTE[S.auth.ich.Rolle]; return r === '*' || (!!r && r.indexOf(b) >= 0); }
  // Ohne Bereich = Volontärs- und Stammdaten (nur Admin und Übungsleiter)
  function kannSchreiben(bereich) { if (!S.auth) return false; if (RECHTE[S.auth.ich.Rolle] === '*') return true; return !!bereich && darfBlatt(BEREICH_BLATT[bereich]); }
  function darfBericht() { return S.auth && ['Admin', 'Übungsleiter', 'Ortsstellenleitung'].indexOf(S.auth.ich.Rolle) >= 0; }
  function istAdmin() { return S.auth && S.auth.ich.Rolle === 'Admin'; }

  function aendern(blatt, row, typ) { return aendernMehrere([[blatt, row, typ]]); }
  // Seit 0.18.0: mehrere Änderungen auf einmal (z. B. „alle bestätigen“, Löschen samt Anwesenheiten) – nur einmal neu berechnen.
  // Jede Änderung trägt mit, welchen Wert das Handy vorher kannte (alt): Die Schnittstelle erkennt so Konflikte je Feld.
  function aendernMehrere(liste) {
    if (liste.some((x) => !darfBlatt(x[0]))) { toast('Das darf deine Rolle nicht ändern.'); return false; }
    const zuletzt = {};
    liste.forEach(([blatt, row, typ]) => {
      const op = { opId: uid('op'), typ: typ || 'upsert', blatt: blatt, row: row, ts: jetztIso() };
      if (op.typ === 'upsert' && S.daten) {
        const k = blatt + '|' + schluessel(blatt).map((x) => row[x]).join('|');
        const vorher = zuletzt[k] || (S.daten[blatt] || []).find((r) => passt(blatt, r, row));
        if (vorher) {
          op.alt = {};
          Object.keys(row).forEach((f) => { if (schluessel(blatt).indexOf(f) < 0 && f.charAt(0) !== '_') op.alt[f] = vorher[f] === undefined || vorher[f] === null ? '' : vorher[f]; });
        }
        zuletzt[k] = Object.assign({}, vorher || {}, row);
      }
      S.queue.push(op);
    });
    speichere(LS.queue, S.queue);
    aufbauen();
    abgleichBald();
    return true;
  }
  // Rückfrage im App-Stil statt Handy-Dialog. Der Knopf heißt wie die Aktion in der Frage („… löschen?“ → „Löschen“).
  function frage(text, knopf) {
    return new Promise((fertig) => {
      const verben = [['endgültig löschen', 'Löschen', 1], ['löschen', 'Löschen', 1], ['entfernen', 'Entfernen', 1], ['sperren', 'Sperren', 1], ['abmelden', 'Abmelden', 1], ['zurücksetzen', 'Zurücksetzen', 0], ['zurücknehmen', 'Zurücknehmen', 0], ['aufnehmen', 'Aufnehmen', 0], ['markieren', 'Markieren', 0]];
      const kopfText = String(text).split('\n')[0];
      const v = verben.find((x) => kopfText.indexOf(x[0] + '?') >= 0 || kopfText.indexOf(x[0] + ' ') >= 0 && kopfText.indexOf('?') > kopfText.indexOf(x[0]));
      const ja = knopf || (v ? v[1] : 'Ja'); const gefahr = v ? v[2] : 0;
      const absaetze = String(text).split(/\n\n+/);
      const box = document.createElement('div'); box.className = 'frage-ueberlagerung'; box.setAttribute('role', 'alertdialog'); box.setAttribute('aria-modal', 'true');
      box.innerHTML = '<div class="frage-fenster"><div class="frage-text">' + absaetze.map((a, i) => '<p' + (i ? ' class="frage-zusatz' + (/^Achtung/.test(a) ? ' achtung' : '') + '"' : '') + '>' + esc(a).replace(/\n/g, '<br>') + '</p>').join('') + '</div>' +
        '<div class="frage-knoepfe"><button type="button" class="knopf" data-f="nein">Abbrechen</button><button type="button" class="knopf ' + (gefahr ? 'gefahr-voll' : 'haupt') + '" data-f="ja">' + esc(ja) + '</button></div></div>';
      const zu = (ok) => { box.remove(); document.removeEventListener('keydown', taste, true); S.klickSperre = Date.now() + 300; fertig(ok); };
      const taste = (e) => { if (e.key === 'Escape') { e.preventDefault(); zu(false); } };
      box.addEventListener('click', (e) => { e.stopPropagation(); const b = e.target.closest('[data-f]'); if (b) zu(b.dataset.f === 'ja'); else if (e.target === box) zu(false); });
      document.addEventListener('keydown', taste, true);
      document.body.appendChild(box); box.querySelector('[data-f="nein"]').focus();
    });
  }
  // Gelöschte Zeilen merken, damit „Rückgängig“ sie vollständig wiederherstellen kann
  function zeilenKopie(blatt, rows) { return rows.map((r) => [blatt, Object.assign({}, r)]); }
  function wiederherstellen(kopien) { if (kopien.length) aendernMehrere(kopien.map(([b, r]) => [b, r])); render(); }
  function signaturSpeichern(anwesenheitId, dataUrl) {
    if (!darfBlatt('Anwesenheiten')) return;
    S.queue.push({ opId: uid('op'), typ: 'signatur', anwesenheitId: anwesenheitId, dataUrl: dataUrl, ts: jetztIso() });
    speichere(LS.queue, S.queue);
    aufbauen();
    abgleichBald();
  }

  // ── Schnittstelle und Abgleich ──────────────────────────────
  function apiUrl() { return (window.VOLO_CONFIG && window.VOLO_CONFIG.apiUrl) || ''; }
  const warte = (ms) => new Promise((f) => setTimeout(f, ms));
  // Seit 0.18.0: für Check-in und Zusage – ist die Schnittstelle gerade belegt (Ansturm) oder kurz weg, bis zu 3-mal still nachversuchen.
  // Doppelt schadet nicht: die Schnittstelle erkennt einen schon gespeicherten Check-in.
  async function apiGeduldig(body) {
    for (let i = 0; ; i++) {
      let r;
      try { r = await api(body); } catch (e) { if (i >= 2) throw e; await warte(1500 + i * 1000); continue; }
      if (r && r.fehler === 'beschaeftigt' && i < 3) { await warte(1200 + Math.random() * 1800 + i * 800); continue; }
      return r;
    }
  }
  async function api(body) {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const t = setTimeout(() => ctrl && ctrl.abort(), 45000);
    // Seit 0.24.1: verständliche Meldungen statt „Failed to fetch“ / „Load failed“ (iPhone) / „Unexpected token <“;
    // e.offline sagt dem Abgleich sicher, dass das Handy (oder die Schnittstelle) gerade nicht erreichbar ist.
    const fehler = (text, offline) => { const e = new Error(text); e.offline = !!offline; return e; };
    let r;
    try {
      r = await fetch(apiUrl(), { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), signal: ctrl ? ctrl.signal : undefined });
    } catch (e) {
      throw fehler(e && e.name === 'AbortError' ? 'Keine Antwort (Zeitüberschreitung) – bitte gleich nochmal.' : 'Keine Verbindung – bitte Internet prüfen.', true);
    } finally {
      clearTimeout(t);
    }
    const text = await r.text().catch(() => '');
    try { return JSON.parse(text); } catch (e) {
      throw fehler('Die Schnittstelle antwortet gerade nicht richtig' + (r.status && r.status !== 200 ? ' (' + r.status + ')' : '') + ' – bitte gleich nochmal.', false);
    }
  }

  let abgleichTimer = null;
  function abgleichBald() { clearTimeout(abgleichTimer); abgleichTimer = setTimeout(abgleich, 1200); }
  // Neu zeichnen, ohne ein offenes Formular oder eine laufende Eingabe zu zerstören
  function sanftRendern() {
    const a = document.activeElement;
    if (S.modal || (a && ['INPUT', 'TEXTAREA', 'SELECT'].indexOf(a.tagName) >= 0)) { renderStatus(); return; }
    render();
  }

  // Seit 0.18.0: Antwort der Schnittstelle übernehmen. Liefert true, wenn sich Daten geändert haben.
  function protokollAb() { const p = S.server && S.server.Protokoll; return p && p.length && p[0].Zeitpunkt ? String(p[0].Zeitpunkt) : ''; }
  function datenUebernehmen(s) {
    if (s.ich && JSON.stringify(s.ich) !== JSON.stringify(S.auth.ich)) { S.auth.ich = s.ich; speichere(LS.auth, S.auth); }
    S.letzterSync = jetztIso();
    speichere(LS.sync, S.letzterSync);
    if (s.unveraendert || !s.daten) return false;
    const d = normalisieren(s.daten);
    if (s.protokollTeil && S.server && S.server.Protokoll) {
      // nur neue Protokoll-Einträge bekommen: vorne anfügen, doppelte weglassen, höchstens 600
      const kenn = (e) => [e.Zeitpunkt, e.Nutzer, e.Aktion, e.Blatt, e.Datensatz_ID, e.Feld, e.Alt, e.Neu].join('\u0001');
      const neu = d.Protokoll || [], da = {};
      neu.forEach((e) => { da[kenn(e)] = 1; });
      d.Protokoll = neu.concat(S.server.Protokoll.filter((e) => !da[kenn(e)])).slice(0, 600);
    }
    S.server = d;
    S.stand = s.stand || '';
    // Seit 0.24.1: Passt die Datenmenge nicht mehr in den Speicher am Handy (Fotos der FWKO, auch die FWKO-App liegt unter
    // derselben Adresse), zuerst Platz schaffen. Klappt es trotzdem nicht, den Stand NICHT merken – sonst zeigt die App
    // nach dem nächsten Start alte Daten, weil die Schnittstelle „unverändert“ meldet.
    let gespeichert = speichere(LS.server, S.server, true);
    if (!gespeichert) { try { localStorage.removeItem(LS.server); } catch (e) { /* egal */ } gespeichert = speichere(LS.server, S.server, true); }
    if (!gespeichert && (Object.keys(S.fotos || {}).length || localStorage.getItem('volo.fotos'))) { S.fotos = {}; try { localStorage.removeItem('volo.fotos'); } catch (e) { /* egal */ } gespeichert = speichere(LS.server, S.server, true); }
    speichere(LS.stand, gespeichert ? S.stand : '', true);
    if (!gespeichert && !S.speicherVoll) { S.speicherVoll = true; toast('Speicher am Handy ist voll – die App lädt beim nächsten Start alles frisch.'); }
    return true;
  }
  let besetzt = 0;
  async function abgleich() {
    if (S.syncing) { S.nochmal = true; return; } // seit 0.17.1: gleich danach nochmal statt bis zu 60 s warten
    if (!S.auth || !apiUrl()) return;
    S.syncing = true; S.nochmal = false; renderStatus();
    let neu = false;
    const fehlerVorher = S.syncFehler, queueVorher = S.queue.length;
    try {
      // Alle 10 Minuten einmal komplett frisch (ohne Zwischenspeicher der Schnittstelle), sonst nur mit dem bekannten Stand
      const frisch = !S.stand || !S.vollAm || Date.now() - S.vollAm > 10 * 60000;
      const basis = () => ({ key: S.auth.key, stand: frisch ? '' : S.stand, frisch: frisch, protokollAb: frisch ? '' : protokollAb() });
      let geladen = false;
      while (S.queue.length) {
        const paket = S.queue.slice(0, 25);
        const letzte = S.queue.length <= paket.length;
        const res = await api(Object.assign(basis(), { action: 'ops', ops: paket, mitDaten: letzte }));
        if (!res.ok) { pruefeAnmeldung(res); throw new Error(res.fehler || 'Abgleich fehlgeschlagen'); }
        const erledigt = {};
        (res.ergebnisse || []).forEach((e) => {
          erledigt[e.opId] = true;
          if (!e.ok) {
            const op = paket.find((o) => o.opId === e.opId);
            S.fehlerOps.push({ zeit: jetztIso(), fehler: e.fehler, blatt: op && op.blatt, row: op && op.row });
          } else if (e.konflikt) {
            toast('Jemand anderer hat das inzwischen geändert – der neuere Wert bleibt.');
          }
        });
        S.queue = S.queue.filter((o) => !erledigt[o.opId]);
        speichere(LS.queue, S.queue);
        speichere(LS.fehler, S.fehlerOps.slice(-30));
        // seit 0.18.0: die letzte Sendung bringt die neuen Daten gleich mit (ältere Schnittstelle: ohne „stand“ → unten laden)
        if (letzte && res.stand) { if (datenUebernehmen(res)) neu = true; geladen = true; }
        if (!Object.keys(erledigt).length) break;
      }
      if (!geladen) {
        const s = await api(Object.assign(basis(), { action: 'sync' }));
        if (!s.ok) { pruefeAnmeldung(s); throw new Error(s.fehler || 'Laden fehlgeschlagen'); }
        if (datenUebernehmen(s)) neu = true;
      }
      if (frisch) { S.vollAm = Date.now(); speichere(LS.voll, S.vollAm); }
      S.online = true; S.syncFehler = ''; besetzt = 0;
      if (neu || S.queue.length !== queueVorher) aufbauen();
      if (neu) { vorlagenErgaenzen(); metaSpeichern(); }
      setTimeout(fotosLaden, 0); // seit 0.21.0: Profilfotos der FWKO (nur geänderte)
      if (S.startPruefung) { S.startPruefung = false; setTimeout(neueAufgabenPruefen, 0); }
    } catch (e) {
      if (String(e && e.message) === 'beschaeftigt' && besetzt < 3) {
        // Schnittstelle gerade belegt (mehrere gleichzeitig): still gleich nochmal, Änderungen bleiben am Handy
        besetzt++; S.syncFehler = '';
        setTimeout(abgleich, 1500 + Math.random() * 2500);
      } else {
        S.online = navigator.onLine && !(e && e.offline) && !/fetch|network|abort|load failed/i.test(String(e && e.message));
        S.syncFehler = S.online ? (String(e && e.message) === 'beschaeftigt' ? 'Gerade viel los – versuche es gleich nochmal.' : String(e.message || e)) : '';
      }
    } finally {
      S.syncing = false;
      // seit 0.18.0: nur neu zeichnen, wenn sich etwas geändert hat (sonst springt nichts beim Lesen)
      if (neu || S.queue.length !== queueVorher || S.syncFehler !== fehlerVorher) sanftRendern(); else renderStatus();
      const noch = S.nochmal; S.nochmal = false;
      if (noch && S.queue.length && !S.syncFehler && S.online) setTimeout(abgleich, 200);
    }
  }
  function pruefeAnmeldung(res) {
    if (res && res.fehler === 'nicht_angemeldet') {
      toast('Dieses Gerät ist nicht mehr freigeschaltet. Bitte neue Einladung anfordern.');
      abmelden(true);
    }
  }
  async function abmelden(still) {
    if (!still && !(await frage('Dieses Gerät abmelden? Noch nicht abgeglichene Änderungen gehen verloren.'))) return;
    try { pushAus(true); caches.delete('volo-meta'); } catch (e) { /* egal */ }
    Object.values(LS).forEach((k) => { if (k !== LS.schrift) localStorage.removeItem(k); });
    localStorage.removeItem('volo.fotos');
    sessionStorage.clear();
    location.hash = '';
    location.reload();
  }

  // ── Fachlogik ────────────────────────────────────────────────
  const D = () => S.daten;
  const termin = (id) => S.idx.termin[id];
  const person = (id) => S.idx.person[id];
  function nutzerName(id) { const n = S.idx.nutzer[id]; return n ? n.Name : id; }
  function name(p) { return (p.Vorname || '') + ' ' + (p.Nachname || ''); }
  function aktivePersonen() { return D().Personen.filter((p) => p.Status === 'Interessent' || p.Status === 'In Ausbildung'); }
  function nutzerZusatz(n) {
    if (!n) return ' (nicht mehr vorhanden)';
    if (n.Aktiv === 'geloescht') return ' (gelöscht)';
    if (n.Aktiv === 'nein') return ' (gesperrt)';
    if (NUR_LESEN.indexOf(n.Rolle) >= 0) return ' (' + n.Rolle + ')';
    return '';
  }
  // Auswahl für Formulare: aktive Nutzer plus alle, die im Eintrag schon stehen – damit beim Speichern niemand verloren geht
  function auswahlNutzer(behalten) {
    const liste = aktiveNutzer().slice();
    (behalten || []).forEach((id) => { const n = S.idx.nutzer[id]; if (n && liste.indexOf(n) < 0) liste.push(n); });
    return liste;
  }
  // „Für wen?“ bei Aufgaben (seit 0.16.0 Auswahlliste): ich zuerst, dann alle anderen nach Name; wer schon eingetragen ist, bleibt mit Zusatz
  function fuerWenOptionen(an) {
    const ich = S.auth.ich.ID;
    const liste = auswahlNutzer([an]);
    const mich = liste.filter((n) => n.ID === ich).map((n) => [n.ID, n.Name + ' (ich)']);
    if (!mich.length) mich.push([ich, (S.auth.ich.Name || 'Ich') + ' (ich)']);
    const andere = liste.filter((n) => n.ID !== ich).sort((a, b) => String(a.Name).localeCompare(String(b.Name), 'de')).map((n) => [n.ID, n.Name + nutzerZusatz(n)]);
    if (an && an !== ich && !S.idx.nutzer[an]) andere.push([an, an + ' (nicht mehr vorhanden)']);
    return mich.concat(andere);
  }
  function verlorene(behalten) { return (behalten || []).filter((id) => !S.idx.nutzer[id]); }
  function aktiveNutzer() { return D().Nutzer.filter((n) => n.Aktiv !== 'nein' && n.Aktiv !== 'geloescht' && NUR_LESEN.indexOf(n.Rolle) < 0); }
  function einstellung(k, std) { const e = D().Einstellungen.find((x) => x.Schluessel === k); return e && e.Wert !== '' ? String(e.Wert) : std; }
  function anfFuer(status) {
    return D().Anforderungen.filter((a) => a.Aktiv !== 'nein' && a.Gilt_fuer_Status === status)
      .sort((a, b) => zahl(a.Reihenfolge) - zahl(b.Reihenfolge));
  }
  function erledigung(pid, aid) { return S.idx.erl[pid + '|' + aid]; }
  function zutFuer(pid, art) {
    return zutVonPerson(pid).filter((z) => termin(z.Termin_ID) && termin(z.Termin_ID).Art === art)
      .sort((a, b) => String(termin(a.Termin_ID).Beginn).localeCompare(String(termin(b.Termin_ID).Beginn)));
  }
  // Person kommt aus der FWKO-App: bis zur Weiterleitung pflegt die Freiwilligenkoordination die Interessenten-Haken
  function vonFwko(p) { return !!(p && p.FWKO_ID); }
  // seit 0.22.0: Community erst, wenn bei der FWKO alles da und weitergeleitet ist; ohne FWKO: alle Punkte vor der Community erledigt
  function communityFrei(p) {
    if (vonFwko(p)) { const st = fwkoStand(p) || {}; return !!(st.freigabe && st.weitergeleitet); }
    const pk = punkte(p);
    return !pk.length || pk.every((x) => x.st === 'ok');
  }
  function communityGesperrt(p) {
    return '<button class="knopf breit gesperrt" disabled aria-disabled="true">' + ICON.schloss + 'In Community aufgenommen</button>' +
      '<div class="klein" style="margin-top:-0.3rem">' + (vonFwko(p) ? 'Erst möglich, wenn bei der FWKO alle Unterlagen da sind und alles an den Bezirk weitergeleitet ist.' : 'Erst möglich, wenn alle Punkte vor der Community erledigt sind.') + '</div>';
  }
  function fwkoPflegt(p) { return vonFwko(p) && p.Status === 'Interessent'; }
  // Seit 0.21.0: Stand bei der FWKO (nur ansehen), Rückfrage beim Beenden, Profilfoto
  function jsonVon(v) { try { const o = JSON.parse(String(v || '')); return o && typeof o === 'object' ? o : null; } catch (e) { return null; } }
  function fwkoStand(p) { return vonFwko(p) ? jsonVon(p.FWKO_Stand) : null; }
  function fwkoBeendet(p) { return vonFwko(p) ? jsonVon(p.FWKO_Beendet) : null; }
  function fwkoFrage(p) { const b = fwkoBeendet(p); return b && !b.antwort && (p.Status === 'Interessent' || p.Status === 'In Ausbildung') ? b : null; }
  function fwkoBleibt(p) { const b = fwkoBeendet(p); return b && b.antwort === 'nein' && (p.Status === 'Interessent' || p.Status === 'In Ausbildung') ? b : null; }
  function tageText(n) { return n === 1 ? '1 Tag' : n + ' Tagen'; }
  function seitTagen(s) { const t = tageBis(s); return t === null ? null : -t; }
  function langTag(s) { return s ? wochentag(s) + ' ' + kurz(s) : ''; }
  function fwkoTelefon() { return einstellung('FWKO_Telefon', '').replace(/^'/, ''); }
  function fwkoText(p) {
    const st = fwkoStand(p) || {}, n = name(p).trim();
    if (st.weitergeleitet && !st.community) return 'Hallo! ' + n + ' ist laut FWKO-App seit ' + kurz(st.weitergeleitet) + ' an den Bezirk weitergeleitet. Nimmst du ' + (p.Vorname || '') + ' noch in die WhatsApp-Community auf? Danke!';
    if (st.freigabe) return 'Hallo! Bei ' + n + ' ist laut FWKO-App seit ' + kurz(st.alleDaSeit) + ' alles da. Kannst du die Unterlagen an den Bezirk weiterleiten und ' + (p.Vorname || '') + ' in die Community aufnehmen? Danke!';
    const fehlt = (st.unterlagen || []).filter((u) => !u.am).map((u) => u.n);
    if (fehlt.length) return 'Hallo! Bei ' + n + ' fehlt laut FWKO-App noch: ' + fehlt.join(', ') + '. Hast du es schon bekommen? Danke!';
    return 'Hallo! Wie ist der Stand bei ' + n + '? Danke!';
  }
  // Profilfotos: nie im Abgleich. Die Schnittstelle holt sie bei der FWKO, das Handy merkt sie sich (nur solange die Version passt).
  function fotoBild(p) { const c = vonFwko(p) && S.fotos[p.FWKO_ID]; return p.Foto_Version && c && c.v === p.Foto_Version ? c.b64 : ''; }
  function fotosMerken() { try { localStorage.setItem('volo.fotos', JSON.stringify(S.fotos)); } catch (e) { /* Speicher voll: dann eben ohne */ } }
  let fotoLaeuft = false;
  const fotoVersucht = {};
  async function fotosLaden() {
    if (fotoLaeuft || !S.auth || !S.daten || !navigator.onLine) return;
    const gueltig = {};
    D().Personen.forEach((p) => { if (vonFwko(p) && p.Foto_Version) gueltig[p.FWKO_ID] = String(p.Foto_Version); });
    let weg = false;
    Object.keys(S.fotos).forEach((k) => { if (!gueltig[k]) { delete S.fotos[k]; weg = true; } });
    if (weg) fotosMerken();
    const fehlen = Object.keys(gueltig).filter((k) => !(S.fotos[k] && S.fotos[k].v === gueltig[k]) && fotoVersucht[k] !== gueltig[k]).slice(0, 40);
    if (!fehlen.length) return;
    fotoLaeuft = true;
    fehlen.forEach((k) => { fotoVersucht[k] = gueltig[k]; });
    try {
      const r = await api({ action: 'fwko_fotos', key: S.auth.key, ids: fehlen });
      if (r && r.ok) { Object.keys(r.fotos || {}).forEach((k) => { const x = r.fotos[k]; if (x && x.b64) S.fotos[k] = { v: String(x.v), b64: x.b64 }; }); fotosMerken(); sanftRendern(); }
      else fehlen.forEach((k) => { delete fotoVersucht[k]; });
    } catch (e) { fehlen.forEach((k) => { delete fotoVersucht[k]; }); } finally { fotoLaeuft = false; }
  }
  function farbeVon(id) { let h = 0; String(id).split('').forEach((c) => { h = (h * 31 + c.charCodeAt(0)) | 0; }); return ['#7A8FA6', '#8C7A6B', '#6B8C7A', '#8A6F8F', '#A08A5A', '#5F7F95', '#94706A'][Math.abs(h) % 7]; }
  function avatar(p, gross) {
    const b = fotoBild(p);
    return '<span class="avatar' + (gross ? ' gross' : '') + '" aria-hidden="true" style="--av:' + farbeVon(p.ID) + '">' + (b ? '<img alt="" src="data:image/jpeg;base64,' + b + '">' : esc(((p.Vorname || '?').charAt(0) + (p.Nachname || '').charAt(0)).toUpperCase())) + '</span>';
  }
  async function bildZeigen(pid) {
    const p = person(pid); if (!p || !p.Foto_Version) return;
    S.modal = { typ: 'bild', id: pid }; render();
    if (S.gross[p.FWKO_ID] && S.gross[p.FWKO_ID].v === p.Foto_Version) return;
    try {
      const r = await api({ action: 'fwko_fotos', key: S.auth.key, gross: p.FWKO_ID });
      if (r && r.ok && r.b64) { S.gross[p.FWKO_ID] = { v: String(r.version || p.Foto_Version), b64: r.b64 }; if (S.modal && S.modal.typ === 'bild') render(); }
    } catch (e) { /* bleibt beim kleinen Bild */ }
  }
  function fwkoFrageKarte(p, b, schreib) {
    const geloescht = /gelöscht/.test(b.grund || '');
    return '<div class="karte orange"><div class="klein fett" style="color:#8A3B00">RÜCKFRAGE AUS DER FWKO-APP</div><div><b>' + esc(name(p)) + '</b>: in der FWKO-App ' + (geloescht ? 'als Fehleintrag gelöscht' : 'beendet') +
      (b.grund && !geloescht ? ' (Grund: ' + esc(b.grund) + (b.kommentar ? ' – ' + esc(b.kommentar) : '') + ')' : '') + (b.am ? ' am ' + kurz(b.am) : '') + '. Auch hier ausscheiden?</div>' +
      (schreib ? '<div class="knopfreihe"><button class="knopf haupt" data-act="fwko-ja" data-id="' + p.ID + '">Ja, auch hier</button><button class="knopf" data-act="fwko-nein" data-id="' + p.ID + '">Nein, bleibt</button></div>' : '') + '</div>';
  }
  // Zeilen „Stand bei der FWKO“: [Art (ok/offen/warn/plan/leer), Titel, Text]
  function fwkoZeilen(p, st) {
    const z = [];
    if (st.quelle !== 'von Hand') z.push(['ok', st.fotoTablet ? 'Formulare und Foto (Tablet)' : 'Formulare (Tablet)', st.quelle === 'aus Volo übernommen' ? 'beim Erstgespräch per Mail gesendet' : 'im RK-Postfach der FWKO seit ' + kurz(st.erst)]);
    (st.unterlagen || []).forEach((u) => {
      if (u.am) { const t = seitTagen(u.am); z.push(['ok', u.n, 'da seit ' + kurz(u.am) + (t > 0 ? ' (seit ' + tageText(t) + ')' : ' (heute)')]); }
      else z.push(['offen', u.n, 'fehlt noch' + (st.erst ? ' · Erstgespräch vor ' + tageText(Math.max(0, seitTagen(st.erst))) : '')]);
    });
    [1, 2].forEach((nr) => {
      const d = (st.dienste || []).find((x) => Number(x.nr) === nr);
      if (!d) { z.push(['leer', nr + '. Schnupperdienst', 'noch nicht eingetragen']); return; }
      const was = langTag(d.datum) + ' · ' + d.art + ' ' + d.von + '–' + d.bis;
      if (d.erledigt === 'ja') z.push(['ok', nr + '. Schnupperdienst', was + ' · war da']);
      else if (d.erledigt === 'nein') z.push(['offen', nr + '. Schnupperdienst', was + ' · nicht gekommen']);
      else if (d.datum < heute()) z.push(['warn', nr + '. Schnupperdienst', was + ' · stattgefunden? (noch nicht eingetragen)']);
      else z.push(['plan', nr + '. Schnupperdienst', was + ' · geplant']);
    });
    if (st.weitergeleitet) { const n = st.alleDaSeit ? seitTagen(st.alleDaSeit) - seitTagen(st.weitergeleitet) : null; z.push(['ok', 'An den Bezirk', 'weitergeleitet am ' + kurz(st.weitergeleitet) + (n !== null && n >= 0 ? ' (' + (n === 0 ? 'am selben Tag wie' : tageText(n) + ' nach') + ' „alles da“)' : '')]); }
    else if (st.freigabe) z.push(['warn', 'An den Bezirk', 'noch nicht weitergeleitet · alles da seit ' + tageText(Math.max(0, seitTagen(st.alleDaSeit)))]);
    else z.push(['leer', 'An den Bezirk', 'noch nicht – erst, wenn alles da ist']);
    if (st.community) z.push(['ok', 'WhatsApp-Community', 'aufgenommen am ' + kurz(st.community) + (/Volo-App/.test(st.communityVon || '') ? ' (vom Volo-Team)' : '')]);
    else if (st.weitergeleitet) z.push(['warn', 'WhatsApp-Community', 'noch offen · seit ' + tageText(Math.max(0, seitTagen(st.weitergeleitet)))]);
    else z.push(['leer', 'WhatsApp-Community', 'noch nicht']);
    return z;
  }
  const FWKO_PUNKT = { ok: ['✓', '#1D6B34', '#1D6B34'], offen: ['!', '#C8001A', '#A3141E'], warn: ['!', '#B07A00', '#7A4E00'], plan: ['•', '#1F4E8C', '#1F4E8C'], leer: ['–', '#9A9A9A', '#555555'] };
  function fwkoBlock(p, schreib) {
    const st = fwkoStand(p) || {}, frage = fwkoFrage(p), bleibt = fwkoBleibt(p);
    let h = '';
    if (frage) h += fwkoFrageKarte(p, frage, schreib);
    const statusPill = p.Status === 'Interessent' ? '<span class="pill s-due">Interessent</span><span class="pill fw-blau">bei der FWKO</span>' : '<span class="pill ' + (p.Status === 'In Ausbildung' ? 's-ok' : 's-open') + '">' + esc(p.Status) + '</span>';
    const fotoText = p.Foto_Version ? (st.fotoTablet ? 'Foto vom Tablet' : 'Foto von der FWKO') + (fotoBild(p) ? ' · antippen zum Vergrößern' : ' · wird geladen …') : 'Noch kein Foto – macht die FWKO';
    h += '<div class="karte"><div class="zeile-mitte"><button class="foto-knopf" data-act="fwko-bild" data-id="' + p.ID + '" aria-label="Foto vergrößern"' + (p.Foto_Version ? '' : ' disabled') + '>' + avatar(p, true) + '</button>' +
      '<div class="wachsen spalte"><div class="pillreihe">' + statusPill + (bleibt ? '<span class="pill fw-orange">in FWKO beendet</span>' : '') + '</div><span class="klein">' + esc(fotoText) + '</span></div></div>' +
      (st.erst ? '<div class="klein">' + (st.quelle === 'von Hand' ? 'Bei der FWKO von Hand angelegt ' : 'Erstgespräch ') + esc(langTag(st.erst)) + '</div>' : '') +
      (st.manuell ? '<div class="grau-box"><b>Von Hand angelegt</b> am ' + esc(kurz(st.manuell.am)) + (st.manuell.von ? ' von ' + esc(st.manuell.von) : '') + '<br>Grund: ' + esc(st.manuell.grund || '–') + '</div>' : '') + '</div>';
    if (bleibt) h += '<div class="karte orange"><div><b>In der FWKO-App beendet</b>' + (bleibt.am ? ' am ' + esc(kurz(bleibt.am)) : '') + (bleibt.grund ? ' · ' + esc(bleibt.grund) : '') + '. Hier läuft ' + esc(p.Vorname) + ' weiter.</div>' +
      (schreib ? '<button class="knopf" data-act="fwko-wieder" data-id="' + p.ID + '">Bei der FWKO wieder aufnehmen</button>' : '') + '</div>';
    const zeilen = fwkoZeilen(p, st).map((z) => { const k = FWKO_PUNKT[z[0]]; return '<div class="fw-zeile"><span class="fw-punkt" style="background:' + k[1] + '" aria-hidden="true">' + k[0] + '</span><span class="wachsen"><b>' + esc(z[1]) + '</b><br><span style="color:' + k[2] + '">' + esc(z[2]) + '</span></span></div>'; }).join('');
    const innen = '<div class="karte fw-stand">' + zeilen +
      '<div class="fw-frei ' + (st.freigabe ? 'gruen' : 'gelb') + '">' + (st.freigabe ? 'Freigegeben für weitere Dienste (alle Unterlagen da)' : 'Höchstens 2 Dienste, bis alle Unterlagen da sind') + '</div>' +
      (st.geaendert ? '<div class="klein">Zuletzt bei der FWKO geändert: ' + esc(langTag(st.geaendert)) + '</div>' : '') + '</div>';
    if (p.Status === 'Interessent') h += '<div class="abschnitt">Stand bei der FWKO' + info('Trägt die Freiwilligenkoordination in der FWKO-App ein. Hier nur zum Ansehen.') + '</div>' + innen;
    else h += '<details class="aufklapp"><summary class="abschnitt">Stand bei der FWKO</summary>' + innen + '</details>';
    if (p.Status === 'Interessent' && !frage) {
      h += '<button class="knopf breit" data-act="fwko-erinnern" data-id="' + p.ID + '">' + ICON.wa.replace('<svg', '<svg width="20" height="20"') + 'FWKO erinnern</button>';
      if (schreib) h += communityFrei(p) ? '<button class="knopf haupt breit" data-act="community" data-id="' + p.ID + '">In Community aufgenommen</button>' : communityGesperrt(p);
    }
    return h;
  }
  // Person kommt aus dem Erstgespräch am Tablet (Doks-App); Test = aus dem Testmodus der Doks-App
  function ausDoks(p) { return !!(p && p.Doks_Vorgang); }
  function istTest(p) { return !!(p && p.Test === 'ja'); }
  function abwesend(p) { return p.Abwesend_von && p.Abwesend_bis && p.Abwesend_von <= heute() && heute() <= p.Abwesend_bis; }

  function anfStand(p, a) {
    const k = KURZ[a.Name] || a.Name;
    if (erledigung(p.ID, a.ID)) return { st: 'ok', kurz: k, text: a.Name + ' erledigt', anf: a };
    if (zahl(a.Frist_Tage) && p.Community_Eintritt) {
      const start = (a.Bezugsdatum && p[a.Bezugsdatum]) || p.Community_Eintritt;
      const frist = p.Daten_weitergeleitet ? addTage(p.Daten_weitergeleitet, zahl(a.Frist_Tage)) : addTage(start, zahl(a.Frist_Tage));
      const warn = addTage(start, zahl(a.Erinnerung_Tage));
      if (heute() > frist) return { st: 'miss', kurz: k, text: a.Name + ' überfällig (Frist ' + kurz(frist) + ')', frist: frist, anf: a };
      if (heute() >= warn) return { st: 'due', kurz: k, text: a.Name + ' offen · bis ' + kurz(frist), frist: frist, anf: a };
      return { st: 'open', kurz: k, text: a.Name + ' bis ' + kurz(frist), frist: frist, anf: a };
    }
    return { st: 'open', kurz: k, text: a.Name + ' offen', anf: a };
  }

  function terminStand(p, art) {
    const zs = zutFuer(p.ID, art);
    const basis = { art: art, kurz: art, alle: zs };
    const fertig = zs.find((z) => ERFOLG[art].indexOf(z.Ergebnis) >= 0);
    if (fertig) return Object.assign(basis, { st: 'ok', text: art + (art === 'Prüfung' ? ' bestanden' : ' erledigt'), zut: fertig });
    const cur = zs.slice().reverse().find((z) => ['verschoben', 'verpasst', 'nicht bestanden'].indexOf(z.Ergebnis) < 0);
    if (cur) {
      const t = termin(cur.Termin_ID);
      const ende = t.Ende || t.Beginn;
      if (ende && ende < heute()) return Object.assign(basis, { st: 'due', text: art + ' vorbei · Ergebnis eintragen', zut: cur, ergebnisFehlt: true, frist: ende });
      const wh = art === 'Prüfung' && zahl(cur.Antritt) > 1 ? ' (WH' + (zahl(cur.Antritt) - 1) + ')' : '';
      if (cur.Angemeldet_am) return Object.assign(basis, { st: 'reg', text: art + wh + ' am ' + kurz(t.Beginn) + ' · angemeldet', zut: cur });
      const ad = t.Anmeldeschluss;
      if (ad && ad < heute()) return Object.assign(basis, { st: 'miss', text: art + wh + ': Anmeldeschluss ' + kurz(ad) + ' verpasst', zut: cur, frist: ad, verpasst: true });
      if (ad && tageBis(ad) <= 14) return Object.assign(basis, { st: 'due', text: art + wh + ' · Anmeldung bis ' + kurz(ad), zut: cur, frist: ad });
      return Object.assign(basis, { st: 'open', text: art + wh + ' am ' + kurz(t.Beginn) + (ad ? ' · Anmeldung bis ' + kurz(ad) : ''), zut: cur, frist: ad });
    }
    if (art === 'Block 1') {
      if (p.Community_Eintritt && tageBis(p.Community_Eintritt) <= -7) return Object.assign(basis, { st: 'due', text: 'Block 1: Kurstermin zuweisen', zuweisen: true });
      return Object.assign(basis, { st: 'open', text: 'Block 1: noch kein Termin', zuweisen: true });
    }
    if (art === 'Block 2') {
      const b1 = terminStand(p, 'Block 1');
      if (b1.st === 'ok' || b1.st === 'reg') return Object.assign(basis, { st: 'due', text: 'Block 2: Termin zuweisen', zuweisen: true });
      return Object.assign(basis, { st: 'open', text: 'Block 2: nach Block 1', zuweisen: true });
    }
    if (art === 'Prüfung') {
      const nb = zs.filter((z) => z.Ergebnis === 'nicht bestanden').length;
      if (nb >= 3) return Object.assign(basis, { st: 'miss', text: 'Prüfung 3× nicht bestanden – wie geht es weiter?' });
      const b1 = terminStand(p, 'Block 1'), b2 = terminStand(p, 'Block 2');
      if (b1.st === 'ok' && b2.st === 'ok') return Object.assign(basis, { st: 'due', text: nb ? 'Prüfung: WH' + nb + ' zuweisen' : 'Bereit für die Prüfung · Termin zuweisen', zuweisen: true, bereit: !nb });
      return Object.assign(basis, { st: 'open', text: 'Prüfung: nach Block 1 und 2', zuweisen: true });
    }
    return Object.assign(basis, { st: 'open', text: 'Übungstag (optional)', zuweisen: true });
  }

  function punkte(p) {
    if (p.Status === 'Interessent') return anfFuer('Interessent').map((a) => anfStand(p, a));
    if (p.Status === 'In Ausbildung') return anfFuer('In Ausbildung').map((a) => anfStand(p, a)).concat(['Block 1', 'Block 2', 'Prüfung'].map((art) => terminStand(p, art)));
    return [];
  }
  // Interne Dringlichkeit: DSGVO/KI vor Kurs/Prüfung vor Uniform (Uniform melden sie selbst), danach Dokumente
  function gewicht(x) {
    if (!x) return 9;
    if (x.anf) { if (/DSGVO/.test(x.anf.Name)) return 1; if (/Uniform/.test(x.anf.Name)) return 3; return 4; }
    if (x.art) return 2;
    return 5;
  }
  const faellig = (x) => (x.st === 'miss' || x.st === 'due' ? 0 : 1);
  function dringVergleich(a, b) { return faellig(a) - faellig(b) || gewicht(a) - gewicht(b) || PRIO[a.st] - PRIO[b.st]; }
  function naechster(pk) {
    const offen = pk.filter((x) => x.st !== 'ok').sort(dringVergleich);
    return offen[0] || { st: 'ok', text: 'alles erledigt' };
  }
  function anwesenheit(p) {
    const ab = D().Uebungsabende.filter((a) => a.Datum && a.Datum <= heute() && (!p.Community_Eintritt || a.Datum >= p.Community_Eintritt));
    const ids = {}; ab.forEach((a) => { ids[a.ID] = a; });
    const da = anwVonPerson(p.ID).filter((w) => ids[w.Abend_ID]);
    const letzte = da.map((w) => ids[w.Abend_ID].Datum).sort().pop() || '';
    return { da: da.length, von: ab.length, letzte: letzte };
  }

  // Standardvorlagen. V01–V04 stehen seit der Einrichtung in der Tabelle, die übrigen ergänzt die App einmalig.
  const VORLAGEN_STANDARD = [
    ['V01', 'DSGVO/KI-Schulung', 'Hallo {Vorname}, bitte denk an die DSGVO/KI-Schulung. Gib uns kurz Bescheid, wenn sie erledigt ist.'],
    ['V02', 'Kursanmeldung', 'Hallo {Vorname}, der Anmeldeschluss für {Termin} am {Beginn} ist am {Anmeldeschluss}. Bitte melde dich an und gib uns kurz Bescheid.'],
    ['V03', 'Prüfung', 'Hallo {Vorname}, der Anmeldeschluss für deine Prüfung ({Antritt}) am {Beginn} ist am {Anmeldeschluss}. Bitte melde dich an.'],
    ['V04', 'Uniform', 'Hallo {Vorname}, hast du deine Uniform schon bestellt?'],
    ['V05', 'Schnupperdienste', 'Hallo {Vorname}, hast du deine Schnupperdienste schon gemacht? Gib uns kurz Bescheid, dann tragen wir es ein.'],
    ['V06', 'Dokumente', 'Hallo {Vorname}, für deinen Start fehlt uns noch: {Punkt}. Bitte bring es zur nächsten Übung mit oder schick es uns.'],
    ['V07', 'Kurstermin wählen', 'Hallo {Vorname}, als Nächstes steht {Termin} an. Diese Termine sind möglich:\n{Termine}\nWelcher passt dir?'],
    ['V08', 'Kurs Rückmeldung', 'Hallo {Vorname}, wie ist {Termin} am {Beginn} gelaufen? Gib uns kurz Bescheid.'],
    ['V09', 'Einladung Übung', 'Hallo zusammen! Nächste Übung:\n{Datum}, {Zeit} Uhr\nThema: {Thema}\n\nBitte kurz zu- oder absagen:\n{Link}'],
    ['V10', 'Erinnerung Übung', 'Erinnerung: Morgen ist Übung!\n{Datum}, {Zeit} Uhr\nThema: {Thema}\n\nWer noch nicht geantwortet hat, bitte kurz zu- oder absagen:\n{Link}'],
    ['V11', 'Zusage nachfragen', 'Hallo {Vorname}, kommst du zur Übung am {Datum} ({Zeit} Uhr)? Bitte kurz zu- oder absagen: {Link}'],
    ['V13', 'Sammel-Erinnerung', 'Hallo {Vorname}, kurz ein paar offene Punkte:\n\n{Punkte}\n\nGib uns kurz Bescheid, wenn etwas erledigt ist. Danke!'],
    ['V12', 'Ausbildungsplan', 'Hallo {Vorname}, hier dein Ausbildungsplan:\n\n{Plan}\n\nBei Fragen melde dich gerne!'],
  ];
  const PLATZHALTER = {
    'DSGVO/KI-Schulung': ['Vorname'], Kursanmeldung: ['Vorname', 'Termin', 'Beginn', 'Anmeldeschluss'], 'Prüfung': ['Vorname', 'Antritt', 'Beginn', 'Anmeldeschluss'],
    Uniform: ['Vorname'], Schnupperdienste: ['Vorname'], Dokumente: ['Vorname', 'Punkt'], 'Kurstermin wählen': ['Vorname', 'Termin', 'Termine'],
    'Kurs Rückmeldung': ['Vorname', 'Termin', 'Beginn'], 'Einladung Übung': ['Datum', 'Zeit', 'Thema', 'Kursleiter', 'Link'],
    'Erinnerung Übung': ['Datum', 'Zeit', 'Thema', 'Kursleiter', 'Link'], 'Zusage nachfragen': ['Vorname', 'Datum', 'Zeit', 'Thema', 'Link'], Ausbildungsplan: ['Vorname', 'Plan'], 'Sammel-Erinnerung': ['Vorname', 'Punkte'],
  };
  // Frühere Standardtexte: Wurden sie nie angepasst, zieht die App sie auf den neuen Stand nach.
  const VORLAGEN_ALT = {
    V06: { text: 'Hallo {Vorname}, für deinen Start fehlt uns noch: {Punkt}. Bitte bring es zum nächsten Übungsabend mit oder schick es uns.' },
    V09: { anlass: 'Einladung Übungsabend', text: 'Hallo zusammen! Nächster Übungsabend:\n{Datum}, {Zeit} Uhr\nThema: {Thema}\n\nBitte kurz zu- oder absagen:\n{Link}' },
    V10: { anlass: 'Erinnerung Übungsabend', text: 'Erinnerung: Morgen ist Übungsabend!\n{Datum}, {Zeit} Uhr\nThema: {Thema}\n\nWer noch nicht geantwortet hat, bitte kurz zu- oder absagen:\n{Link}' },
    V11: { text: 'Hallo {Vorname}, kommst du zum Übungsabend am {Datum} ({Zeit} Uhr)? Bitte kurz zu- oder absagen: {Link}' },
  };
  // Kategorien für Vorlagen: bestimmen, wo die Vorlage angeboten wird und welche Textbausteine passen
  const VORLAGEN_KAT = {
    person: { name: 'Erinnerung an eine Person', wo: 'beim „Erinnern“ auf der Personenkarte', platz: ['Vorname', 'Nachname', 'Termin', 'Beginn', 'Anmeldeschluss', 'Punkt'] },
    uebung: { name: 'Übung: Nachricht an die Gruppe', wo: 'bei „Einladung“ in der Übung', platz: ['Datum', 'Zeit', 'Thema', 'Kursleiter', 'Link'] },
    'uebung-person': { name: 'Übung: Nachricht an eine Person', wo: 'beim Nachfragen einzelner Personen in der Einladung', platz: ['Vorname', 'Datum', 'Zeit', 'Thema', 'Link'] },
  };
  const PLATZ_TEXT = { Vorname: 'Vorname', Nachname: 'Nachname', Termin: 'Kurs/Termin', Beginn: 'Beginn', Anmeldeschluss: 'Anmeldeschluss', Antritt: 'Antritt (WH)', Punkt: 'offener Punkt', Termine: 'mögliche Termine', Plan: 'Ausbildungsplan',
    Datum: 'Datum', Zeit: 'Uhrzeit', Thema: 'Thema', Kursleiter: 'Kursleiter', Link: 'Zusage-Link', Punkte: 'Liste der Punkte' };
  function standardKat(anlass) { return /Einladung Übung|Erinnerung Übung/.test(anlass) ? 'uebung' : anlass === 'Zusage nachfragen' ? 'uebung-person' : 'person'; }
  function eigeneVorlagen(kat) { const std = VORLAGEN_STANDARD.map((x) => x[0]); return D().Vorlagen.filter((v) => std.indexOf(v.ID) < 0 && v.Aktiv !== 'nein' && (!kat || v.Kategorie === kat)); }
  function vorlage(anlass) {
    const v = D().Vorlagen.find((x) => x.Anlass === anlass && x.Aktiv !== 'nein');
    if (v) return String(v.Text);
    const st = VORLAGEN_STANDARD.find((x) => x[1] === anlass);
    return st ? st[2] : '';
  }
  // Platzhalter ersetzen. Zeilen wie „Thema: {Thema}“ fallen weg, wenn der Wert leer ist.
  function fuellen(text, werte) {
    return String(text).split('\n').filter((z) => !/^\s*[^{}\n]{0,30}:\s*\{(\w+)\}\s*$/.test(z) || werte[z.match(/\{(\w+)\}/)[1]]).join('\n')
      .replace(/\{(\w+)\}/g, (m, k) => (k in werte ? werte[k] : m));
  }
  function vorlagenErgaenzen() {
    if (!istAdmin() || !S.server) return;
    VORLAGEN_STANDARD.forEach((v) => {
      const da = D().Vorlagen.find((x) => x.ID === v[0]) || D().Vorlagen.find((x) => x.Anlass === v[1]);
      if (!da) { aendern('Vorlagen', { ID: v[0], Anlass: v[1], Text: v[2], Aktiv: 'ja' }); return; }
      const alt = VORLAGEN_ALT[v[0]];
      if (!alt || da.ID !== v[0]) return;
      const row = { ID: da.ID };
      if (alt.anlass && da.Anlass === alt.anlass) row.Anlass = v[1];
      if (alt.text && String(da.Text) === alt.text) row.Text = v[2];
      if (Object.keys(row).length > 1) aendern('Vorlagen', row);
    });
  }
  function varianteSichtbar(v) { return v && !/^Übernahme/i.test(v) ? v : ''; }
  function terminName(t) { const v = varianteSichtbar(t.Variante); return t.Art + (v ? ' ' + v.replace(/\s*\(.*\)/, '') : ''); }
  function vorlageFuer(punkt) {
    if (punkt.anf) {
      if (punkt.anf.ID === 'A07' || /Uniform/.test(punkt.anf.Name)) return 'Uniform';
      if (/DSGVO/.test(punkt.anf.Name)) return 'DSGVO/KI-Schulung';
      if (/Schnupper/.test(punkt.anf.Name)) return 'Schnupperdienste';
      return 'Dokumente';
    }
    if (!punkt.art) return '';
    const t = punkt.zut && termin(punkt.zut.Termin_ID);
    if (!t) return 'Kurstermin wählen';
    if (punkt.ergebnisFehlt || !t.Anmeldeschluss) return 'Kurs Rückmeldung';
    return punkt.art === 'Prüfung' ? 'Prüfung' : 'Kursanmeldung';
  }
  function moeglicheTermine(art) {
    return D().Termine.filter((t) => t.Art === art && t.Aktiv !== 'nein' && t.Beginn >= heute() && (!t.Anmeldeschluss || t.Anmeldeschluss >= heute()))
      .sort((a, b) => String(a.Beginn).localeCompare(String(b.Beginn))).slice(0, 4)
      .map((t) => '• ' + lang(t.Beginn) + (t.Ende && t.Ende !== t.Beginn ? '–' + lang(t.Ende) : '') + (varianteSichtbar(t.Variante) ? ' · ' + t.Variante : '') + (t.Anmeldeschluss ? ' · Anmeldung bis ' + lang(t.Anmeldeschluss) : '')).join('\n') || '• (noch keine Termine im Katalog)';
  }
  function ohneAnrede(t) { const r = String(t).replace(/^Hallo [^,\n]*,\s*/, ''); return r.charAt(0).toUpperCase() + r.slice(1); }
  function sammelNachricht(p, punkte2) {
    if (punkte2.length === 1) return nachricht(p, punkte2[0]);
    return fuellen(vorlage('Sammel-Erinnerung'), { Vorname: p.Vorname || '', Punkte: punkte2.map((x) => '• ' + ohneAnrede(nachricht(p, x)).replace(/\n/g, '\n  ')).join('\n') });
  }
  function nachricht(p, punkt) {
    punkt = punkt || {};
    const anlass = vorlageFuer(punkt);
    if (!anlass) return 'Hallo ' + (p.Vorname || '') + ', ';
    const z = punkt.zut, t = z && termin(z.Termin_ID);
    return fuellen(vorlage(anlass), {
      Vorname: p.Vorname || '', Termin: t ? terminName(t) : ({ 'Prüfung': 'die Prüfung', 'Übungstag': 'der Übungstag' }[punkt.art] || punkt.art || ''), Beginn: t ? lang(t.Beginn) : '', Anmeldeschluss: t ? lang(t.Anmeldeschluss) : '',
      Antritt: z && zahl(z.Antritt) > 1 ? 'WH' + (zahl(z.Antritt) - 1) : 'Erstantritt', Punkt: punkt.anf ? punkt.anf.Name : '', Termine: punkt.art ? moeglicheTermine(punkt.art) : '',
    });
  }
  function waLink(p, text) { const n = telefonWa(p.Telefon); return n ? 'https://wa.me/' + n + '?text=' + encodeURIComponent(text) : ''; }
  function smsLink(p, text) { const n = String(p.Telefon || '').replace(/[^0-9+]/g, ''); return n ? 'sms:' + n + '?body=' + encodeURIComponent(text) : ''; }

  // Seit 0.23.0: „Neu aus dem Erstgespräch“ nur 24 Stunden ab dem Eintreffen hier (Angelegt_am), „Gesehen ✓“ je Handy
  const NEU_STUNDEN = 24;
  function gesehenListe() {
    const l = lade(LS.gesehen, {}) || {}, grenze = Date.now() - 4 * 86400000;
    Object.keys(l).forEach((k) => { if (l[k] < grenze) delete l[k]; });
    return l;
  }
  function ankunft(p, st) {
    const a = String(p.Angelegt_am || '');
    if (/T\d{2}:\d{2}/.test(a)) return new Date(a).getTime();
    const d = /^\d{4}-\d{2}-\d{2}/.test(a) ? a.slice(0, 10) : String(st.erst || '').slice(0, 10);
    return /^\d{4}-\d{2}-\d{2}$/.test(d) ? new Date(d + 'T00:00:00').getTime() : null;
  }
  function fwkoNeu(p, st) {
    if (!st.erst || gesehenListe()[p.ID]) return false;
    const t = ankunft(p, st);
    return t !== null && Date.now() - t < NEU_STUNDEN * 3600000;
  }
  // Seit 0.24.1: einmal je Zeichnen berechnen (Leiste unten und „Aktuell“ brauchen dasselbe; vorher doppelt für alle Personen)
  let aktMemo = null;
  function aufgabenAktuell() {
    if (aktMemo && aktMemo.daten === S.daten) return aktMemo.liste.slice();
    const liste = aufgabenAktuellBerechnen();
    aktMemo = { daten: S.daten, liste: liste };
    return liste.slice();
  }
  function aufgabenAktuellBerechnen() {
    const liste = [];
    aktivePersonen().forEach((p) => {
      if (abwesend(p)) return;
      const pk = punkte(p);
      // Seit 0.21.0: Hinweise zu Praktikanten bei der FWKO (kein Push; der alte Hinweis „Von der FWKO übergeben“ entfällt)
      if (vonFwko(p)) {
        const st = fwkoStand(p) || {}, fr = fwkoFrage(p);
        if (fr) liste.push({ p: p, st: 'due', wann: 'jetzt', titel: 'In der FWKO-App ' + (/gelöscht/.test(fr.grund || '') ? 'gelöscht' : 'beendet') + ' – auch hier ausscheiden?', sub: name(p) + (fr.grund && !/gelöscht/.test(fr.grund) ? ' · Grund: ' + fr.grund : ''), typ: 'fwko-frage', frist: heute() });
        else if (p.Status === 'Interessent') {
          const alt = seitTagen(st.geaendert || st.erst);
          if (st.weitergeleitet && st.freigabe && !st.community) liste.push({ p: p, st: 'due', wann: 'jetzt', titel: 'Weitergeleitet · Community offen', sub: name(p) + ' · an den Bezirk am ' + kurz(st.weitergeleitet), typ: 'community', frist: heute() });
          else if (st.freigabe && !st.weitergeleitet) {
            const t = Math.max(0, seitTagen(st.alleDaSeit) || 0);
            if (t <= 1) liste.push({ p: p, st: 'open', wann: 'Info', titel: 'Freigegeben für Dienste', sub: name(p) + ' · alle Unterlagen da · weitere Dienste über die Dienstplanung', typ: 'fwko-info', frist: heute() });
            else liste.push({ p: p, st: 'due', wann: 'jetzt', titel: 'Alles da · noch nicht weitergeleitet', sub: name(p) + ' · alles da seit ' + kurz(st.alleDaSeit) + ' (' + tageText(t) + ')', typ: 'fwko-erinnern', frist: heute() });
          } else if (alt !== null && alt >= 21) liste.push({ p: p, st: 'due', wann: 'jetzt', titel: 'Bei der FWKO seit 3 Wochen unverändert', sub: name(p) + ' · zuletzt geändert ' + kurz(st.geaendert || st.erst), typ: 'fwko-erinnern', frist: heute() });
          else if (fwkoNeu(p, st)) liste.push({ p: p, st: 'open', wann: 'neu', titel: st.quelle === 'von Hand' ? 'Neu von der FWKO' : 'Neu aus dem Erstgespräch', sub: name(p) + ' · ' + (st.quelle === 'von Hand' ? 'angelegt ' : 'Erstgespräch ') + langTag(st.erst) + ' · bei der FWKO', typ: 'fwko-neu', frist: heute() });
        }
      }
      if (p.Status === 'Interessent' && !vonFwko(p) && pk.length && pk.every((x) => x.st === 'ok')) {
        liste.push({ p: p, st: 'due', wann: 'jetzt', titel: 'Bereit für die Community', sub: name(p) + ' · Schnupperdienste und Dokumente erledigt', typ: 'community', frist: heute() });
      }
      pk.forEach((x, i) => {
        if (x.st !== 'due' && x.st !== 'miss') return;
        if (x.bereit) return; // eigener Hinweis "bereit für die Prüfung"
        if (x.anf && fwkoPflegt(p)) return; // seit 0.21.0: Unterlagen pflegt die FWKO, eigene Hinweise oben
        liste.push({ p: p, st: x.st, punkt: x, nr: i, wann: x.st === 'miss' ? 'über­fällig' : wann(x.frist), titel: x.text, sub: name(p) + (x.zut && !x.zut.Angemeldet_am && !x.ergebnisFehlt ? ' · nicht angemeldet' : ''), frist: x.frist || heute() });
      });
    });
    return liste.sort((a, b) => PRIO[a.st] - PRIO[b.st] || String(a.frist).localeCompare(String(b.frist)));
  }
  function meineAufgaben() { return D().Aufgaben.filter((a) => a.An_Nutzer === S.auth.ich.ID && !a.Erledigt_am).sort((a, b) => String(a.Faellig_am || '9').localeCompare(String(b.Faellig_am || '9'))); }

  function personLoeschbar(p) { return istTest(p) || (!anwVonPerson(p.ID).length && !zutVonPerson(p.ID).length); }
  function plusTage(iso, n) { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  const BLATT_TEXT = { Personen: 'Volontäre', Erledigungen: 'Haken', Termine: 'Terminkatalog', Zuteilungen: 'Termine bei Personen', Uebungsabende: 'Übungen', Anwesenheiten: 'Anwesenheit und Unterschriften', Taetigkeiten: 'Tätigkeiten', Taetigkeit_Personen: 'Tätigkeiten (Personen)', Aufgaben: 'Aufgaben', Vorlagen: 'Vorlagen', Zusagen: 'Zusagen', Anforderungen: 'Anforderungen' };
  const EINF_LEITUNG = [['Aktuell', 'Zeigt, was jetzt zu tun ist: Fristen der Volontäre, heutige Übung, deine Aufgaben.'], ['Volontäre', 'Alle Personen mit Status und Terminen. „+ Person“ legt jemanden an, Antippen öffnet die Karte.'], ['Übung', 'Übung anlegen, beim Termin antippen wer da ist, unterschreiben lassen, abschließen und als PDF teilen.'], ['Stunden', 'Eigene Tätigkeiten eintragen. Stunden aus Übungen kommen automatisch dazu.']];
  const EINFUEHRUNG = {
    Admin: EINF_LEITUNG.concat([['Nutzerkonten', 'Unter „Mehr“ → „Team“ lädst du Leute ein und vergibst Rollen.']]),
    'Übungsleiter': EINF_LEITUNG,
    Support: [['Übung', 'Übungen anlegen, Einladung schicken, Anwesenheit und Unterschriften erfassen.'], ['Aufgaben', 'Aufgaben im Team verteilen und abhaken.'], ['Stunden', 'Eigene Tätigkeiten eintragen.'], ['Volontäre', 'Du siehst alle Personen, änderst aber nichts daran.']],
    Hospitant: [['Ansehen', 'Du siehst Volontäre, Übungen und Stunden, kannst aber nichts ändern.'], ['Lupe', 'Mit der Lupe oben findest du Personen und Übungen schnell.']],
    Ortsstellenleitung: [['Überblick', 'Du siehst alles: Volontäre, Übungen, Stunden und Aufgaben – nur ansehen.'], ['Bericht', 'Unter „Mehr“ → „Auswertungen“ → „Bericht“ gibt es die Jahresübersicht als PDF.'], ['Statistik', 'Stunden je Person und Monat unter „Stunden“ → „Statistik“.']],
  };
  function seiteSuche() {
    return kopf('Suche', '', { zurueck: '#/aktuell', hilfe: 'allgemein' }) + '<main class="inhalt"><label class="suche">' + ICON.lupe + '<input id="glob-suche" type="search" placeholder="Name, Thema, Aufgabe, Telefon …" value="' + esc(S.suche || '') + '" autocomplete="off" aria-label="Suchbegriff"></label><div id="such-liste">' + sucheHtml(S.suche || '') + '</div></main>' + leiste('');
  }
  function sucheHtml(q) {
    q = String(q || '').trim().toLowerCase();
    if (q.length < 2) return '<div class="leer">Mindestens 2 Zeichen eingeben. Gesucht wird in Volontären (auch Historie), Übungen, Aufgaben, Tätigkeiten und Terminen.</div>';
    const passt = (t) => String(t || '').toLowerCase().indexOf(q) >= 0;
    const ziffern = q.replace(/[^0-9]/g, '');
    const abschnitt = (titel, liste) => liste.length ? '<div class="abschnitt">' + esc(titel) + ' · ' + liste.length + '</div>' + liste.slice(0, 10).join('') + (liste.length > 10 ? '<div class="klein">… und ' + (liste.length - 10) + ' weitere</div>' : '') : '';
    const k = (inner, attr) => '<' + (attr.indexOf('href') === 0 ? 'a ' : 'button type="button" ') + attr + ' class="karte liste-eintrag" style="text-decoration:none;color:inherit;text-align:left">' + inner + '</' + (attr.indexOf('href') === 0 ? 'a' : 'button') + '>';
    const pers = D().Personen.filter((p) => passt(name(p)) || passt(p.Bemerkung_kurz) || passt(p.Dienstnummer) || (ziffern.length >= 3 && String(p.Telefon || '').replace(/[^0-9]/g, '').indexOf(ziffern) >= 0))
      .map((p) => k('<div class="fett">' + esc(name(p)) + '</div><div class="klein">' + esc(p.Status + (p.Bemerkung_kurz ? ' · ' + p.Bemerkung_kurz : '')) + '</div>', 'href="#/person/' + p.ID + '"'));
    const ueb = D().Uebungsabende.filter((a) => passt(a.Thema) || passt(a.Kursleiter) || passt(a.Datum) || passt(lang(a.Datum))).sort((a, b) => String(b.Datum).localeCompare(String(a.Datum)))
      .map((a) => k('<div class="fett">' + esc(a.Thema || 'Übung') + '</div><div class="klein">' + esc(wochentag(a.Datum) + ' ' + lang(a.Datum) + (a.Kursleiter ? ' · ' + a.Kursleiter : '')) + '</div>', 'href="#/abend/' + a.ID + '"'));
    const auf = D().Aufgaben.filter((a) => passt(a.Titel) || passt(a.Beschreibung) || passt(nutzerName(a.An_Nutzer)))
      .map((a) => k('<div class="fett">' + esc(a.Titel) + (a.Erledigt_am ? ' ✓' : '') + '</div><div class="klein">für ' + esc(nutzerName(a.An_Nutzer)) + (a.Faellig_am ? ' · bis ' + esc(lang(a.Faellig_am)) : '') + '</div>', kannSchreiben('aufgaben') ? 'data-act="aufgabe-bearbeiten" data-id="' + a.ID + '"' : 'href="#/aufgaben"'));
    const taet = D().Taetigkeiten.filter((t) => passt(t.Bemerkung) || D().Taetigkeit_Personen.some((x) => x.Taetigkeit_ID === t.ID && passt(nutzerName(x.Nutzer_ID)))).sort((a, b) => String(b.Datum).localeCompare(String(a.Datum)))
      .map((t) => k('<div class="fett">' + esc(t.Bemerkung || 'Tätigkeit') + '</div><div class="klein">' + esc(lang(t.Datum) + ' · ' + stundenText(zahl(t.Stunden)) + ' · ' + D().Taetigkeit_Personen.filter((x) => x.Taetigkeit_ID === t.ID).map((x) => nutzerName(x.Nutzer_ID)).join(', ')) + '</div>', kannSchreiben('stunden') ? 'data-act="taet-bearbeiten" data-id="' + t.ID + '"' : 'href="#/stunden"'));
    const ter = D().Termine.filter((t) => t.Aktiv !== 'nein' && (passt(t.Art) || passt(t.Variante) || passt(lang(t.Beginn))))
      .map((t) => k('<div class="fett">' + esc(t.Art + (t.Variante ? ' · ' + t.Variante : '')) + '</div><div class="klein">' + esc(lang(t.Beginn)) + '</div>', 'href="#/termine"'));
    const h = abschnitt('Volontäre', pers) + abschnitt('Übungen', ueb) + abschnitt('Aufgaben', auf) + abschnitt('Tätigkeiten', taet) + abschnitt('Termine', ter);
    return h || '<div class="leer">Nichts gefunden für „' + esc(q) + '“.</div>';
  }
  async function csvTeilen(dateiname, kopfzeile, zeilen) {
    const zelle = (v) => { let t = String(v === undefined || v === null ? '' : v); if (/^[=+\-@]/.test(t)) t = "'" + t; return /[";\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
    const text = '\ufeff' + [kopfzeile].concat(zeilen).map((z) => z.map(zelle).join(';')).join('\r\n');
    const f = new File([text], dateiname, { type: 'text/csv' });
    try {
      if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: dateiname }); } catch (e) { if (e.name !== 'AbortError') throw e; } return; }
      const u = URL.createObjectURL(f); const l = document.createElement('a'); l.href = u; l.download = dateiname; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000);
      toast('Datei gespeichert: ' + dateiname);
    } catch (e) { toast('Nicht möglich: ' + (e.message || e)); }
  }

  // ── Router und Grundgerüst ──────────────────────────────────
  function route() { const h = location.hash.replace(/^#\/?/, ''); return h.split('/'); }

  function statusHtml() {
    const wartet = S.queue.length;
    let farbe = '#7CE38B', text = 'aktuell';
    if (S.syncing) { farbe = '#FFE08A'; text = 'gleicht ab …'; }
    else if (!S.online) { farbe = '#D6D6D6'; text = 'offline' + (wartet ? ' · ' + wartet + ' gespeichert' : ''); }
    else if (S.syncFehler) { farbe = '#FFB4B4'; text = 'Fehler beim Abgleich'; }
    else if (wartet) { farbe = '#FFE08A'; text = wartet + ' Änderung' + (wartet > 1 ? 'en' : '') + ' warten'; }
    return '<i style="background:' + farbe + '"></i>' + esc(text);
  }
  function kopf(titel, unter, opts) {
    opts = opts || {};
    return '<header class="kopf">' +
      (opts.zurueck ? '<a class="knopf-rund zurueck" href="' + opts.zurueck + '" data-act="zurueck" aria-label="Zurück">' + ICON.zurueck + '</a>' : '') +
      '<div class="titel">' + (unter ? '<div class="unter">' + esc(unter) + '</div>' : '') + '<h1>' + esc(titel) + '</h1>' +
      '<button class="syncpunkt" data-act="warteschlange" id="syncstatus">' + statusHtml() + '</button></div>' +
      (!opts.zurueck && S.auth ? '<a class="knopf-rund" href="#/suche" aria-label="Suche">' + ICON.lupe + '</a>' : '') +
      '<button class="knopf-rund" data-act="hilfe" data-bereich="' + esc(opts.hilfe || 'allgemein') + '" aria-label="Hilfe">?</button>' +
      '</header>' + (S.auth && NUR_LESEN.indexOf(S.auth.ich.Rolle) >= 0 ? '<div class="nur-lesen" role="note">Nur ansehen: Als ' + esc(S.auth.ich.Rolle) + ' kannst du hier nichts ändern.</div>' : '');
  }
  function leiste(aktiv) {
    const n = aufgabenAktuell().length + abendHinweise().length;
    const na = meineAufgaben().length;
    const eintrag = (r, ic, label, badge) => '<a href="#/' + r + '" class="' + (aktiv === r ? 'an' : '') + '"' + (aktiv === r ? ' aria-current="page"' : '') + '><span class="sym">' + ic + (badge ? '<span class="badge">' + badge + '</span>' : '') + '</span><span class="l-text">' + label + '</span></a>';
    return '<nav class="leiste" aria-label="Hauptnavigation">' +
      eintrag('aktuell', ICON.haus, 'Aktuell', n || '') + eintrag('volontaere', ICON.leute, 'Volontäre') +
      eintrag('abend', ICON.kalender, 'Übung') + eintrag('stunden', ICON.uhr, 'Stunden') + eintrag('aufgaben', ICON.haken, 'Aufgaben', na || '') + eintrag('mehr', ICON.mehr, 'Mehr') + '</nav>';
  }
  function info(text) { return '<button class="info" data-act="hint" data-text="' + esc(text) + '" aria-label="Hinweis">i</button>'; }
  function pillUmbruch(st, text) { return pill(st, text).replace('class="pill ', 'class="pill pill-umbruch '); }
  function pill(st, text) { return '<span class="pill s-' + st + '"><span aria-hidden="true">' + SYM[st] + '</span>' + esc(text) + '</span>'; }

  function render() {
    aktMemo = null; // seit 0.24.1: Zeitfenster („neu“ 24 h, „Gesehen ✓“) bei jedem Zeichnen frisch
    if (!apiUrl() || /HIER_WEB_APP_URL/.test(apiUrl())) { $app.innerHTML = '<div class="anmelden"><h1>Fast fertig</h1><p>In <b>config.js</b> fehlt noch die Web-App-URL aus Apps Script.</p></div>'; return; }
    if (S.pub) { $app.innerHTML = seiteOeffentlich(); nachRender(); return; }
    if (!S.auth) { $app.innerHTML = S.einladung ? seiteEinladung() : seiteOhneEinladung(); return; }
    if (!S.entsperrt) { $app.innerHTML = seitePin(); return; }
    if (S.pinAendern) { $app.innerHTML = seitePinAendern(); return; }
    if (!S.daten) aufbauen();
    const r = route();
    let html;
    try {
      switch (r[0]) {
        case 'volontaere': html = seiteVolontaere(); break;
        case 'person': html = seitePerson(r[1]); break;
        case 'abend': html = r[1] ? seiteAbend(r[1]) : seiteAbende(); break;
        case 'stunden': html = seiteStunden(); break;
        case 'aufgaben': html = r[1] ? zielAufgabe(r[1]) : seiteAufgaben(); break;
        case 'historie': html = seiteHistorie(); break;
        case 'verlauf': html = seiteVerlauf(); break;
        case 'termine': html = seiteTermine(); break;
        case 'anwesenheit': html = seiteAnwesenheit(); break;
        case 'vorlagen': html = seiteVorlagen(); break;
        case 'statistik': html = seiteStatistik(); break;
        case 'bericht': html = seiteBericht(); break;
        case 'suche': html = seiteSuche(); break;
        case 'dokumente': html = seiteDokumente(); break;
        case 'anleitung': html = seiteAnleitung(); break;
        case 'versionen': html = seiteVersionen(); break;
        case 'nutzer': html = seiteNutzer(); break;
        case 'mehr': html = seiteMehr(r[1]); break;
        default: html = seiteAktuell();
      }
    } catch (e) {
      html = kopf('Fehler') + '<div class="inhalt"><div class="karte">Diese Ansicht konnte nicht geladen werden: ' + esc(e.message) + '</div><a class="knopf" href="#/aktuell">Zu „Aktuell“</a></div>';
      if (window.console) console.error(e);
    }
    $app.innerHTML = html + (S.modal ? fensterHtml() : '');
    scrollSperre(!!S.modal);
    nachRender();
  }
  // Solange ein Fenster offen ist, bleibt die Seite dahinter stehen (auch auf dem iPhone)
  function scrollSperre(an) {
    const b = document.body;
    if (an && !b.dataset.sperre) {
      const y = window.scrollY; b.dataset.sperre = String(y);
      Object.assign(b.style, { position: 'fixed', top: -y + 'px', left: '0', right: '0', width: '100%' });
    } else if (!an && b.dataset.sperre) {
      const y = +b.dataset.sperre; delete b.dataset.sperre;
      Object.assign(b.style, { position: '', top: '', left: '', right: '', width: '' });
      window.scrollTo(0, y);
    }
  }
  function renderStatus() {
    const el = document.getElementById('syncstatus');
    if (el) el.innerHTML = statusHtml();
  }

  // ── Anmeldung ───────────────────────────────────────────────
  function logo() { return '<div class="logo" aria-hidden="true"><svg width="36" height="36" viewBox="0 0 20 20"><rect x="7" y="2" width="6" height="16" fill="#fff"/><rect x="2" y="7" width="16" height="6" fill="#fff"/></svg></div>'; }
  function seiteOhneEinladung() {
    return '<div class="anmelden">' + logo() + '<h1>Volo-App RK Seiersberg</h1><p>Diese App ist nur für eingeladene Team-Mitglieder.<br>Öffne den Einladungslink oder gib hier den Code aus der Einladung ein.</p>' +
      '<form data-form="code" style="display:flex;flex-direction:column;gap:0.6rem;width:100%;max-width:18rem"><input name="code" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Code aus der Einladung" aria-label="Einladungscode" style="min-height:3rem;border:1.5px solid #C4C4C4;border-radius:0.75rem;padding:0 0.9rem;font-size:1.15rem;text-align:center;letter-spacing:0.08em"><button class="knopf haupt breit" type="submit">Weiter</button></form></div>';
  }
  function seiteEinladung() {
    if (istIos() && !istInstalliert() && !S.iosWeiter && !S.pinErst) {
      return '<div class="anmelden">' + logo() + '<h1>Zuerst installieren</h1><p style="text-align:left">Am iPhone bitte zuerst die App installieren, sonst bist du nach dem Installieren wieder abgemeldet:</p>' +
        '<ol style="text-align:left;margin:0;padding-left:1.3rem;display:flex;flex-direction:column;gap:0.4rem"><li>Unten auf <b>Teilen</b> tippen (Quadrat mit Pfeil)</li><li><b>„Zum Home-Bildschirm“</b> → <b>„Hinzufügen“</b></li><li>Die App über das neue Symbol öffnen</li><li>Diesen Code eingeben:</li></ol>' +
        '<div style="font-size:1.6rem;font-weight:800;letter-spacing:0.12em;background:var(--grund);border-radius:0.75rem;padding:0.5rem 1rem">' + esc(S.einladung) + '</div>' +
        '<button class="dezent" data-act="ios-weiter">Ohne Installieren im Browser weiter</button></div>';
    }
    const zweiter = !!S.pinErst;
    return '<div class="anmelden">' + logo() + '<h1>Willkommen!</h1>' +
      '<p>' + (zweiter ? 'Bitte PIN zur Bestätigung noch einmal eingeben.' : 'Lege eine 4-stellige PIN fest. Damit öffnest du die App auf diesem Handy.') + '</p>' + pinFeld() + '</div>';
  }
  function seitePin() {
    return '<div class="anmelden">' + logo() + '<h1>Hallo ' + esc(S.auth.ich.Name) + '</h1><p>PIN eingeben</p>' + pinFeld() +
      (S.pinFehler >= 3 ? '<button class="knopf" style="flex:none" data-act="abmelden">PIN vergessen? Gerät abmelden</button>' : '') + '</div>';
  }
  // PIN ändern (seit 0.16.0): aktuelle PIN → neue PIN → wiederholen. Gilt nur auf diesem Handy, die Schnittstelle ist nicht beteiligt.
  function seitePinAendern() {
    const P = S.pinAendern;
    const text = { alt: 'Aktuelle PIN eingeben', neu: 'Neue PIN festlegen', wdh: 'Neue PIN zur Bestätigung noch einmal eingeben' }[P.schritt];
    return '<div class="anmelden">' + logo() + '<h1>PIN ändern</h1><p>' + text + '</p>' + pinFeld() +
      (P.schritt === 'alt' && P.fehler >= 3 ? '<p class="klein" style="margin:0">PIN vergessen? Unter „Mein Gerät“ → „Dieses Gerät abmelden“ und beim Admin eine neue Einladung holen.</p>' : '') +
      '<button class="knopf" style="flex:none" data-act="pin-aendern-ende">Abbrechen</button></div>';
  }
  async function pinAendernSchritt(pin) {
    const P = S.pinAendern;
    if (P.schritt === 'alt') {
      if ((await sha256('volo:' + pin)) !== lade(LS.pin, '')) { P.fehler++; toast('Falsche PIN'); render(); pinFalsch(); return; }
      P.schritt = 'neu'; render(); return;
    }
    if (P.schritt === 'neu') {
      if ((await sha256('volo:' + pin)) === lade(LS.pin, '')) { toast('Bitte eine andere PIN als bisher wählen.'); render(); pinFalsch(); return; }
      P.neu = pin; P.schritt = 'wdh'; render(); return;
    }
    if (pin !== P.neu) { P.neu = ''; P.schritt = 'neu'; toast('Die PINs stimmen nicht überein. Bitte neu festlegen.'); render(); pinFalsch(); return; }
    speichere(LS.pin, await sha256('volo:' + pin));
    S.pinAendern = null; render(); toast('PIN geändert.');
  }
  function pinFeld() {
    let punkte = '';
    for (let i = 0; i < 4; i++) punkte += '<i class="' + (i < S.pinEingabe.length ? 'voll' : '') + '"></i>';
    let tasten = '';
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].forEach((t) => {
      tasten += t ? '<button data-act="pin" data-t="' + t + '" aria-label="' + (t === '⌫' ? 'Löschen' : t) + '">' + t + '</button>' : '<span></span>';
    });
    return '<div class="pinpunkte" aria-label="' + S.pinEingabe.length + ' von 4 Ziffern">' + punkte + '</div><div class="tastatur">' + tasten + '</div>';
  }
  function pinPunkte() {
    const el = document.querySelector('.pinpunkte');
    if (!el) return render();
    el.querySelectorAll('i').forEach((i, n) => i.classList.toggle('voll', n < S.pinEingabe.length));
    el.setAttribute('aria-label', S.pinEingabe.length + ' von 4 Ziffern');
  }
  function pinFalsch() {
    const el = document.querySelector('.pinpunkte');
    if (el) { el.classList.remove('falsch'); void el.offsetWidth; el.classList.add('falsch'); }
    if (navigator.vibrate) navigator.vibrate([40, 60, 40]);
  }
  async function pinTaste(t) {
    if (navigator.vibrate) navigator.vibrate(8);
    if (t === '⌫') S.pinEingabe = S.pinEingabe.slice(0, -1);
    else if (S.pinEingabe.length < 4) S.pinEingabe += t;
    pinPunkte();
    if (S.pinEingabe.length < 4) return;
    await new Promise((r) => setTimeout(r, 160));
    const pin = S.pinEingabe; S.pinEingabe = '';
    if (S.auth && S.entsperrt && S.pinAendern) return pinAendernSchritt(pin);
    if (!S.auth) {
      if (!S.pinErst) { S.pinErst = pin; render(); return; }
      if (S.pinErst !== pin) { S.pinErst = ''; toast('Die PINs stimmen nicht überein. Bitte neu festlegen.'); render(); pinFalsch(); return; }
      try {
        $app.innerHTML = '<div class="anmelden">' + logo() + '<h1>Verbinde …</h1></div>';
        const res = await api({ action: 'einladung', code: S.einladung, geraet: navigator.userAgent.slice(0, 80) });
        if (!res.ok) { S.pinErst = ''; S.einladung = ''; history.replaceState(null, '', location.pathname); $app.innerHTML = '<div class="anmelden">' + logo() + '<h1>Das hat nicht geklappt</h1><p>' + esc(res.fehler) + '</p></div>'; return; }
        S.auth = { key: res.key, ich: res.ich };
        speichere(LS.auth, S.auth);
        speichere(LS.pin, await sha256('volo:' + pin));
        S.entsperrt = true; sessionStorage.setItem('volo.offen', '1');
        speichere(LS.version, APP_VERSION);
        S.einfZeigen = true;
        history.replaceState(null, '', location.pathname + '#/aktuell');
        S.einladung = '';
        S.startPruefung = true;
        aufbauen(); render(); abgleich(); neuInVersion();
      } catch (e) {
        S.pinErst = '';
        $app.innerHTML = '<div class="anmelden">' + logo() + '<h1>Keine Verbindung</h1><p>Zum Einlösen der Einladung braucht das Handy einmal Internet. Bitte später erneut öffnen.</p></div>';
      }
      return;
    }
    if ((await sha256('volo:' + pin)) === lade(LS.pin, '')) {
      S.entsperrt = true; S.pinFehler = 0; sessionStorage.setItem('volo.offen', '1'); S.startPruefung = true;
      render(); abgleich(); neuInVersion();
    } else {
      S.pinFehler++; toast('Falsche PIN'); render(); pinFalsch();
    }
  }

  // ── Aktuell ─────────────────────────────────────────────────
  // ── Aktuell: Zähler, Filter, Sortierung ────────────────────
  const AKT_KAT = [['kurse', 'Kurse & Prüfung'], ['ausb', 'Schulung & Uniform'], ['start', 'Interessenten'], ['orga', 'Übung & Stunden']];
  function aktEinstellung() {
    if (!S.akt) S.akt = Object.assign({ zeit: '', bereich: '', sort: 'dring' }, lade('volo.akt', {}));
    if (typeof S.akt.bereich !== 'string') S.akt.bereich = '';
    return S.akt;
  }
  function aktEintraege() {
    const l = [];
    abendHinweise().forEach((x) => l.push(Object.assign({ art: 'hinweis', kat: 'orga', frist: x.frist || heute(), gew: /QR-Check-in/.test(x.titel) ? 0 : 5 }, x)));
    aufgabenAktuell().forEach((x) => {
      const pk = x.punkt;
      const kat = x.typ === 'community' || /^fwko/.test(x.typ || '') || (pk && pk.anf && pk.anf.Gilt_fuer_Status === 'Interessent') ? 'start' : pk && pk.anf ? 'ausb' : 'kurse';
      l.push(Object.assign({ art: 'person', kat: kat, gew: x.typ === 'community' || /^fwko/.test(x.typ || '') ? 4 : gewicht(pk) }, x));
    });
    l.forEach((x) => { const t = tageBis(x.frist); x.zeit = x.st === 'miss' ? 'ueber' : (t === null || t <= 7) ? 'woche' : 'spaeter'; });
    return l;
  }
  function seiteAktuell() {
    const d = new Date();
    const E = aktEinstellung();
    const alle = aktEintraege();
    const zahlen = { ueber: 0, woche: 0, spaeter: 0 };
    alle.forEach((x) => { zahlen[x.zeit]++; });
    let liste = alle.filter((x) => (!E.zeit || x.zeit === E.zeit) && (!E.bereich || x.kat === E.bereich));
    const name2 = (x) => (x.p ? name(x.p) : '~');
    if (E.sort === 'datum') liste.sort((a, b) => String(a.frist).localeCompare(String(b.frist)) || PRIO[a.st] - PRIO[b.st]);
    else if (E.sort === 'person') liste.sort((a, b) => name2(a).localeCompare(name2(b)) || PRIO[a.st] - PRIO[b.st]);
    else liste.sort((a, b) => a.gew - b.gew || PRIO[a.st] - PRIO[b.st] || String(a.frist).localeCompare(String(b.frist)));
    const bereit = aktivePersonen().filter((p) => !abwesend(p) && terminStand(p, 'Prüfung').bereit);
    const lange = aktivePersonen().filter((p) => p.Status === 'In Ausbildung' && !abwesend(p)).filter((p) => { const a = anwesenheit(p); return a.von >= 3 && (!a.letzte || tageBis(a.letzte) < -42); });
    const mein = meineAufgaben();
    const tag = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'][d.getDay()] + ', ' + d.getDate() + '. ' + MONATE[d.getMonth()];
    let h = kopf('Aktuell', tag, { hilfe: 'aktuell' }) + '<main class="inhalt">';
    D().Uebungsabende.filter((a) => a.Datum === heute() && !a.Abgeschlossen_am).forEach((a) => { h += heuteKarte(a); });
    const morgen = addTage(heute(), 1);
    D().Uebungsabende.filter((a) => a.Datum === morgen && !a.Abgeschlossen_am).forEach((a) => { h += morgenKarte(a); });
    // Zähler = Filter
    h += '<div class="zaehler" role="group" aria-label="Nach Dringlichkeit filtern">' + [['ueber', 'überfällig', 'miss'], ['woche', 'diese Woche', 'due'], ['spaeter', 'später', 'open']].map((k) =>
      '<button class="z-' + k[2] + (E.zeit === k[0] ? ' an' : '') + '" aria-pressed="' + (E.zeit === k[0]) + '" data-act="akt-zeit" data-z="' + k[0] + '"><b>' + zahlen[k[0]] + '</b> ' + k[1] + '</button>').join('') + '</div>';
    h += '<div class="wahlzeile">' + wahl('akt-bereich', 'Bereich', [['', 'Alle Bereiche · ' + alle.filter((x) => !E.zeit || x.zeit === E.zeit).length]].concat(AKT_KAT.map((k) => [k[0], k[1] + ' · ' + alle.filter((x) => x.kat === k[0] && (!E.zeit || x.zeit === E.zeit)).length])), E.bereich) +
      wahl('akt-sort', 'Sortieren', [['dring', 'Nach Dringlichkeit'], ['datum', 'Nach Datum'], ['person', 'Nach Person']], E.sort) + '</div>';
    if (!alle.length) h += '<div class="karte gruen"><span class="fett">Alles erledigt.</span><span class="klein">Keine offenen Fristen.</span></div>';
    else if (!liste.length) h += '<div class="leer">Nichts für diesen Filter. <button class="dezent" data-act="akt-reset">Filter zurücksetzen</button></div>';
    const max = S.aktAlle ? liste.length : 12;
    let letztePerson = '';
    liste.slice(0, max).forEach((x) => {
      if (E.sort === 'person') {
        const pn = x.p ? x.p.ID : '_';
        if (pn !== letztePerson) { h += '<div class="gruppe">' + (x.p ? '<a href="#/person/' + x.p.ID + '">' + esc(name(x.p)) + ' ›</a>' : 'Übung, Stunden & Team') + '</div>'; letztePerson = pn; }
      }
      h += x.art === 'hinweis' ? hinweisKarte(x) : aufgabeKarte(x, E.sort === 'person');
    });
    if (liste.length > max) h += '<button class="knopf" data-act="akt-alle">Weitere ' + (liste.length - max) + ' anzeigen</button>';
    else if (S.aktAlle && liste.length > 12) h += '<button class="dezent" data-act="akt-alle">Weniger anzeigen</button>';
    // Kurz-Infos
    if (bereit.length || mein.length) {
      h += '<div class="abschnitt">Auf einen Blick</div>';
      if (mein.length) h += '<a class="karte kompakt-hinweis" href="#/aufgaben"><span class="pill s-reg">' + mein.length + '</span><span class="wachsen fett">' + (mein.length === 1 ? 'Offene Aufgabe für dich' : 'Offene Aufgaben für dich') + '</span><span class="pfeil">›</span></a>';
      if (bereit.length) h += '<a class="karte gruen kompakt-hinweis" href="#/volontaere"><span class="pill s-ok">' + bereit.length + '</span><span class="wachsen"><span class="fett">bereit für die Prüfung</span><span class="klein" style="display:block;color:#1D4F2A">' + esc(bereit.map((p) => p.Vorname).join(', ')) + '</span></span><span class="pfeil">›</span></a>';
    }
    // Demnächst
    const kommend = [];
    D().Uebungsabende.filter((a) => a.Datum > heute()).sort((a, b) => a.Datum.localeCompare(b.Datum)).slice(0, 2).forEach((a) => {
      kommend.push({ datum: a.Datum, titel: 'Übung' + (a.Thema ? ' · ' + a.Thema : ''), sub: (a.Von || '') + (a.Bis ? '–' + a.Bis : '') + (a.Kursleiter ? ' · ' + a.Kursleiter : ''), link: '#/abend/' + a.ID, knopf: a.Datum === heute() ? 'Starten' : 'Öffnen' });
    });
    D().Termine.filter((t) => t.Beginn >= heute() && tageBis(t.Beginn) <= 45).forEach((t) => {
      const wer = zutVonTermin(t.ID).filter((z) => ['verschoben', 'verpasst'].indexOf(z.Ergebnis) < 0).map((z) => person(z.Person_ID)).filter(Boolean);
      if (wer.length) kommend.push({ datum: t.Beginn, titel: terminName(t) + ' beginnt', sub: wer.map((p) => p.Vorname).join(', ') });
    });
    D().Personen.filter((p) => p.Abwesend_bis && p.Abwesend_bis >= heute() && (p.Status === 'In Ausbildung' || p.Status === 'Interessent')).forEach((p) => {
      kommend.push({ datum: p.Abwesend_von > heute() ? p.Abwesend_von : heute(), titel: p.Vorname + ' abwesend bis ' + kurz(p.Abwesend_bis), sub: (p.Abwesend_Grund ? p.Abwesend_Grund + ' · ' : '') + 'Erinnerungen pausiert', link: '#/person/' + p.ID });
    });
    lange.forEach((p) => { const a = anwesenheit(p); kommend.push({ datum: heute(), titel: p.Vorname + ' länger nicht da', sub: 'zuletzt ' + (a.letzte ? lang(a.letzte) : 'noch nie') + ' · ' + a.da + ' von ' + a.von + ' Übungen', link: '#/person/' + p.ID }); });
    kommend.sort((a, b) => a.datum.localeCompare(b.datum));
    h += '<details class="aufklapp"' + (lade('volo.demnaechst', true) ? ' open' : '') + ' data-merk="volo.demnaechst"><summary class="abschnitt">Demnächst · ' + kommend.length + '</summary><div class="karte" style="padding:0.25rem 0.875rem">';
    if (!kommend.length) h += '<div class="leer">Nichts in den nächsten Wochen.</div>';
    kommend.forEach((k, i) => {
      h += '<div class="zeile" style="padding:0.55rem 0;' + (i < kommend.length - 1 ? 'border-bottom:1px solid #EEE' : '') + '"><div class="datum-box"><span>' + wochentag(k.datum).toUpperCase() + '</span><b>' + kurz(k.datum) + '</b></div>' +
        '<div class="wachsen">' + (k.link && !k.knopf ? '<a href="' + k.link + '" style="color:inherit;text-decoration:none">' : '') + '<div class="fett">' + esc(k.titel) + '</div><div class="klein">' + esc(k.sub) + '</div>' + (k.link && !k.knopf ? '</a>' : '') + '</div>' +
        (k.knopf ? '<a class="knopf dunkel klein-k" href="' + k.link + '">' + k.knopf + '</a>' : '') + '</div>';
    });
    h += '</div></details></main>' + leiste('aktuell');
    return h;
  }

  function wahl(id, label, optionen, wert) {
    return '<label class="wahl"><span class="sr">' + esc(label) + '</span><select data-wahl="' + id + '" aria-label="' + esc(label) + '">' + optionen.map((o) => '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(wert) ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select></label>';
  }
  function aufgabeKarte(a, ohnePerson) {
    const p = a.p, x = a.punkt;
    let haupt = '', neben = '';
    const wa = x ? waLink(p, nachricht(p, x)) : '';
    const zp = '<a class="knopf klein-k" href="#/person/' + p.ID + '">Zur Person</a>';
    if (a.typ === 'community') {
      haupt = kannSchreiben() ? '<button class="knopf haupt klein-k" data-act="community" data-id="' + p.ID + '">Aufgenommen ✓</button>' : '';
      neben = zp;
    } else if (a.typ === 'fwko-erinnern') {
      haupt = '<button class="knopf haupt klein-k" data-act="fwko-erinnern" data-id="' + p.ID + '">FWKO erinnern</button>';
      neben = zp;
    } else if (a.typ === 'fwko-info') {
      haupt = zp;
    } else if (a.typ === 'fwko-neu') {
      haupt = zp;
      neben = '<button class="dezent gesehen-knopf" data-act="gesehen" data-id="' + p.ID + '">Gesehen ✓</button>';
    } else if (a.typ === 'fwko-frage') {
      haupt = kannSchreiben() ? '<button class="knopf haupt klein-k" data-act="fwko-ja" data-id="' + p.ID + '">Ja, auch hier</button><button class="knopf klein-k" data-act="fwko-nein" data-id="' + p.ID + '">Nein, bleibt</button>' : '';
      neben = zp;
    } else if (x.ergebnisFehlt) {
      haupt = kannSchreiben() ? '<button class="knopf haupt klein-k" data-act="ergebnis" data-zid="' + x.zut.ID + '">Ergebnis eintragen</button>' : '';
      neben = zp;
    } else if (x.zuweisen) {
      haupt = kannSchreiben() ? '<button class="knopf haupt klein-k" data-act="zuteilen" data-id="' + p.ID + '" data-art="' + esc(x.art) + '">Termin zuweisen</button>' : '';
      neben = zp;
    } else {
      haupt = wa ? '<a class="knopf haupt klein-k" href="' + wa + '" target="_blank" rel="noopener">WhatsApp</a>' : zp;
      if (kannSchreiben()) {
        if (x.anf && fwkoPflegt(p)) neben = '';
        else if (x.anf) neben = '<button class="knopf klein-k" data-act="anf" data-id="' + p.ID + '" data-aid="' + x.anf.ID + '">Erledigt ✓</button>';
        else if (x.zut && x.verpasst) neben = '<button class="knopf klein-k" data-act="zuteilen" data-id="' + p.ID + '" data-art="' + esc(x.art) + '">Neu zuordnen</button>';
        else if (x.zut) neben = '<button class="knopf klein-k" data-act="angemeldet" data-zid="' + x.zut.ID + '">Angemeldet ✓</button>';
      }
    }
    const sub = ohnePerson ? a.sub.replace(name(p), '').replace(/^ · /, '') : a.sub;
    return '<div class="karte akt-karte"><div class="zeile oben"><span class="pill s-' + a.st + '">' + esc(a.wann) + '</span>' +
      '<div class="wachsen"><div class="fett">' + esc(a.titel) + '</div>' + (sub ? '<div class="klein">' + (ohnePerson ? esc(sub) : '<a href="#/person/' + p.ID + '" style="color:inherit">' + esc(sub) + '</a>') + '</div>' : '') + '</div></div>' +
      '<div class="knopfreihe">' + haupt + neben + '</div></div>';
  }
  function aufgabeZeile(a) {
    const faellig = a.Faellig_am ? ' · bis ' + wochentag(a.Faellig_am) + ' ' + kurz(a.Faellig_am) : '';
    const von = a.Von_Nutzer ? 'von ' + nutzerName(a.Von_Nutzer) : '';
    const an = a.An_Nutzer && a.An_Nutzer !== S.auth.ich.ID ? 'für ' + nutzerName(a.An_Nutzer) : '';
    return '<div class="karte" style="flex-direction:row;align-items:center;gap:0.75rem">' +
      '<button class="haken ' + (a.Erledigt_am ? 'an' : '') + '" data-act="aufgabe-erledigt" data-id="' + a.ID + '" aria-label="' + (a.Erledigt_am ? 'Als offen markieren' : 'Als erledigt markieren') + '">' + (a.Erledigt_am ? '✓' : '') + '</button>' +
      '<' + (kannSchreiben('aufgaben') ? 'button data-act="aufgabe-bearbeiten" data-id="' + a.ID + '" class="wachsen text-knopf"' : 'div class="wachsen"') + '><div class="fett" style="' + (a.Erledigt_am ? 'text-decoration:line-through;color:#555' : '') + '">' + esc(a.Titel) + '</div>' +
      '<div class="klein">' + esc([von, an].filter(Boolean).join(' · ') + faellig) + (a.Erledigt_am ? ' · erledigt ' + kurz(a.Erledigt_am) + (a.Erledigt_von ? ' von ' + esc(a.Erledigt_von) : '') : '') + '</div>' +
      (a.Beschreibung ? '<div class="klein" style="color:#3D3D3D;margin-top:0.2rem">' + esc(a.Beschreibung) + '</div>' : '') + (a.Abend_ID && S.idx.abend[a.Abend_ID] ? '<div class="klein">zur Übung ' + kurz(S.idx.abend[a.Abend_ID].Datum) + '</div>' : '') + '</' + (kannSchreiben('aufgaben') ? 'button' : 'div') + '>' +
      (a.Faellig_am && !a.Erledigt_am && a.Faellig_am < heute() ? pill('miss', 'überfällig') : '') + (kannSchreiben('aufgaben') ? '<button class="stift-knopf" data-act="aufgabe-bearbeiten" data-id="' + a.ID + '" aria-label="Aufgabe bearbeiten">' + ICON.stift + '</button>' : '') + '</div>';
  }

  // ── Volontäre ───────────────────────────────────────────────
  function seiteVolontaere() {
    const f = S.filter;
    const ausb = aktivePersonen().filter((p) => p.Status === 'In Ausbildung').length;
    const inter = aktivePersonen().filter((p) => p.Status === 'Interessent').length;
    let h = kopf('Volontäre', '', { hilfe: 'volontaere' }).replace('</div><button class="knopf-rund" data-act="hilfe"', '<label class="suche">' + ICON.lupe + '<input type="search" id="suche" placeholder="Name suchen" aria-label="Name suchen" value="' + esc(f.suche) + '"></label></div><button class="knopf-rund" data-act="hilfe"');
    h += '<main class="inhalt"><div class="wahlzeile">' +
      wahl('v-status', 'Status', [['', 'Alle · ' + (ausb + inter)], ['ausb', 'In Ausbildung · ' + ausb], ['int', 'Interessenten · ' + inter]], f.ausb === f.int ? '' : f.ausb ? 'ausb' : 'int') +
      wahl('v-offen', 'Anzeigen', [['', 'Alle Punkte'], ['offen', 'Nur offene Punkte']], f.offen ? 'offen' : '') + '</div>' +
      '<div class="wahlzeile">' + wahl('v-sort', 'Sortieren', V_SORT, vSort()) + '</div>' +
      '<div id="liste" style="display:flex;flex-direction:column;gap:0.625rem">' + listeHtml() + '</div>' +
      '<a class="knopf" href="#/historie" style="margin-top:0.5rem">Historie: Abgeschlossene und Ausgeschiedene</a></main>' +
      (kannSchreiben() ? '<button class="fab" data-act="person-neu">' + ICON.plus + 'Person</button>' : '') + leiste('volontaere');
    return h;
  }
  const V_SORT = [['termin', 'Nach Kurs-Terminen'], ['dring', 'Nach Dringlichkeit'], ['vname', 'Vorname A–Z'], ['vname-za', 'Vorname Z–A'], ['nname', 'Nachname A–Z'], ['nname-za', 'Nachname Z–A'],
    ['fort-wenig', 'Fortschritt: am wenigsten zuerst'], ['fort-viel', 'Fortschritt: am meisten zuerst'], ['seit-neu', 'Dabei seit: neueste zuerst'], ['seit-alt', 'Dabei seit: am längsten zuerst'], ['anw', 'Anwesenheit: am wenigsten zuerst']];
  // Seit 0.15.0 ist „Nach Kurs-Terminen“ eine Möglichkeit unter „Sortieren“ (innerhalb der Gruppen nach Dringlichkeit)
  function vGruppe() { return vSort() === 'termin' ? 'termin' : ''; }
  function vSort() { if (!S.vSort) S.vSort = lade('volo.vsort', 'dring'); return S.vSort; }
  function gefiltertePersonen() {
    const f = S.filter;
    let liste = aktivePersonen().map((p) => ({ p: p, pk: punkte(p) }));
    if (f.ausb !== f.int) liste = liste.filter((x) => (f.ausb ? x.p.Status === 'In Ausbildung' : x.p.Status === 'Interessent'));
    if (f.offen) liste = liste.filter((x) => x.pk.some((k) => k.st === 'due' || k.st === 'miss'));
    if (f.suche) { const q = f.suche.toLowerCase(); liste = liste.filter((x) => name(x.p).toLowerCase().indexOf(q) >= 0 || String(x.p.Bemerkung_kurz || '').toLowerCase().indexOf(q) >= 0); }
    const vn = (x) => String(x.p.Vorname || '') + ' ' + String(x.p.Nachname || '');
    const nn = (x) => String(x.p.Nachname || '') + ' ' + String(x.p.Vorname || '');
    const fort = (x) => (x.pk.length ? x.pk.filter((k) => k.st === 'ok' || k.st === 'reg').length / x.pk.length : 0);
    const quote = (x) => { const a = anwesenheit(x.p); return a.von ? a.da / a.von : 1; };
    const seit = (x) => String(x.p.Community_Eintritt || '');
    const cmp = (u, v) => u.localeCompare(v, 'de');
    const V = {
      dring: (a, b) => dringVergleich(naechster(a.pk), naechster(b.pk)) || cmp(vn(a), vn(b)),
      vname: (a, b) => cmp(vn(a), vn(b)), 'vname-za': (a, b) => cmp(vn(b), vn(a)),
      nname: (a, b) => cmp(nn(a), nn(b)), 'nname-za': (a, b) => cmp(nn(b), nn(a)),
      'fort-wenig': (a, b) => fort(a) - fort(b) || cmp(vn(a), vn(b)), 'fort-viel': (a, b) => fort(b) - fort(a) || cmp(vn(a), vn(b)),
      'seit-neu': (a, b) => (seit(b) || '0').localeCompare(seit(a) || '0') || cmp(vn(a), vn(b)), 'seit-alt': (a, b) => (seit(a) || '9').localeCompare(seit(b) || '9') || cmp(vn(a), vn(b)),
      anw: (a, b) => quote(a) - quote(b) || cmp(vn(a), vn(b)),
    };
    return liste.sort(V[vSort()] || V.dring);
  }
  function listeHtml() {
    const f = S.filter;
    const liste = gefiltertePersonen();
    let h = '<div class="klein">' + (f.ausb === f.int ? 'Alle' : f.ausb ? 'In Ausbildung' : 'Interessenten') + ' · ' + liste.length + (liste.length === 1 ? ' Person' : ' Personen') + '</div>';
    if (!liste.length) h += aktivePersonen().length ? '<div class="leer">Keine Personen für diesen Filter.</div>' : '<div class="leer">Noch keine Volontäre eingetragen.' + (kannSchreiben() ? ' <button class="knopf klein-k" data-act="person-neu">Person anlegen</button>' : '') + '</div>';
    if (vGruppe() === 'termin' && liste.length) return h + gruppenHtml(liste);
    liste.forEach((x) => { h += personKarte(x); });
    return h;
  }
  function personKarte(x, zusatz) {
      const p = x.p, pk = x.pk, n = naechster(pk);
      const done = pk.filter((k) => k.st === 'ok' || k.st === 'reg').length;
      const farbe = { ok: '#2E8B4A', reg: '#2E6FB8', due: '#D99A00', miss: '#C8001A', open: '#9A9A9A' }[n.st];
      const wa = (n.st === 'due' || n.st === 'miss') ? waLink(p, nachricht(p, n)) : '';
      const prozent = pk.length ? Math.round(done / pk.length * 100) : 0;
      return '<div class="karte kompakt' + (zusatz ? ' mit-anmeldung' : '') + '"><a href="#/person/' + p.ID + '" class="kompakt-link">' +
        '<div class="kompakt-oben">' + (fotoBild(p) ? avatar(p) : '') + '<span class="gross">' + esc(name(p)) + '</span>' + (fwkoBleibt(p) ? '<span class="pill fw-orange">in FWKO beendet</span>' : fwkoFrage(p) ? '<span class="pill fw-orange">Rückfrage FWKO</span>' : '') +
        (istTest(p) ? '<span class="pill s-due">Test</span>' : '') + (zusatz || '') +
        (abwesend(p) ? '<span class="pill s-open">abwesend</span>' : p.Status === 'Interessent' ? '<span class="pill s-open">' + (vonFwko(p) ? 'bei der FWKO' : 'Interessent') + '</span>' : '') +
        '<span class="kompakt-fort" aria-label="' + done + ' von ' + pk.length + ' erledigt"><span class="balken"><span style="width:' + prozent + '%;background:' + farbe + '"></span></span>' + done + '/' + pk.length + '</span></div>' +
        // Kurzinfo in eigener Zeile unter dem Namen, damit sie nicht untergeht
        (p.Bemerkung_kurz ? '<div class="klein kompakt-bem">' + esc(p.Bemerkung_kurz) + '</div>' : '') +
        '<div class="t-' + n.st + ' naechster"><span aria-hidden="true">' + SYM[n.st] + '</span> ' + esc(n.text) + '</div></a>' +
        (wa ? '<a class="rund-icon" style="background:#E3F2E7" href="' + wa + '" target="_blank" rel="noopener" aria-label="' + esc(p.Vorname) + ' per WhatsApp erinnern">' + ICON.wa + '</a>' : '') + '</div>';
  }
  // Gruppiert nach kommenden Kurs-, Übungstag- und Prüfungsterminen (Zuteilungen ohne Ergebnis). Eine Person kann in mehreren Gruppen stehen.
  function terminGruppen(liste) {
    const idx = {}; liste.forEach((x) => { idx[x.p.ID] = x; });
    const gruppen = {}, mitTermin = {};
    D().Zuteilungen.forEach((z) => {
      const t = D().Termine.find((tt) => tt.ID === z.Termin_ID), x = idx[z.Person_ID];
      if (!t || !x || ['', 'offen'].indexOf(String(z.Ergebnis || '')) < 0 || String(t.Ende || t.Beginn) < heute()) return;
      (gruppen[t.ID] = gruppen[t.ID] || { t: t, leute: [] }).leute.push({ x: x, z: z });
      mitTermin[x.p.ID] = true;
    });
    const liste2 = Object.values(gruppen).sort((a, b) => String(a.t.Beginn).localeCompare(String(b.t.Beginn)) || ARTEN.indexOf(a.t.Art) - ARTEN.indexOf(b.t.Art));
    return { gruppen: liste2, ohne: liste.filter((x) => !mitTermin[x.p.ID]) };
  }
  function gruppenHtml(liste) {
    const G = terminGruppen(liste);
    // Seit 0.15.1: jede Gruppe einklappbar wie bei den Dokumenten, Zustand je Handy gemerkt, rechts die Anzahl
    const gruppe = (key, kopfHtml, zahl, karten, klasse) => '<details class="anl doku-gruppe termin-gruppe' + (klasse || '') + '" data-merk="' + key + '"' + (lade(key, true) ? ' open' : '') + '>' +
      '<summary><span class="wachsen termin-kopf-text">' + kopfHtml + '</span><span class="klein doku-zahl">' + zahl + '</span></summary><div class="termin-liste">' + karten + '</div></details>';
    let h = '';
    G.gruppen.forEach((g, n) => {
      const t = g.t, an = g.leute.filter((l) => l.z.Angemeldet_am).length, erster = n === 0;
      const bis = t.Ende && t.Ende !== t.Beginn ? '–' + kurz(t.Ende) : '';
      const schluss = t.Anmeldeschluss ? (String(t.Anmeldeschluss) < heute() ? 'Anmeldeschluss vorbei' : 'Anmeldeschluss ' + kurz(t.Anmeldeschluss)) : '';
      g.leute.sort((a, b) => (a.z.Angemeldet_am ? 1 : 0) - (b.z.Angemeldet_am ? 1 : 0) || String(a.x.p.Vorname).localeCompare(String(b.x.p.Vorname), 'de'));
      const kopfHtml = '<span class="fett termin-titel">' + esc(terminName(t)) + '</span>' + (erster ? ' <span class="pill s-due">Nächster Termin</span>' : '') +
        '<span class="klein termin-info">' + kurz(t.Beginn) + bis + (schluss ? ' · ' + schluss : '') + ' · <b>' + an + ' von ' + g.leute.length + ' angemeldet</b></span>';
      h += gruppe('volo.vtermin.auf.' + t.ID, kopfHtml, g.leute.length,
        g.leute.map((l) => personKarte(l.x, l.z.Angemeldet_am ? '<span class="pill s-ok">angemeldet ✓</span>' : '<span class="pill s-due">nicht angemeldet</span>')).join(''), erster ? ' naechster-termin' : '');
    });
    if (!G.gruppen.length) h += '<div class="leer">Niemand ist einem kommenden Termin zugeteilt.</div>';
    if (G.ohne.length) h += gruppe('volo.vtermin.auf.ohne', '<span class="fett termin-titel">Ohne Termin</span><span class="klein termin-info">ohne kommenden Kurs, Übungstag oder Prüfung</span>', G.ohne.length, G.ohne.map((x) => personKarte(x)).join(''), '');
    return h;
  }



  // ── Ziel noch nicht am Handy (seit 0.22.2) ─────────────────
  // Eine Benachrichtigung kann schneller da sein als der Abgleich (z. B. „Neu aus dem Erstgespräch“). Statt sofort
  // „gibt es nicht (mehr)“ holt die App bis zu 20 Sekunden lang frische Daten (ohne Zwischenspeicher der Schnittstelle).
  const ZIEL_WARTEN_MS = 20000;
  function zielNachladen() {
    const z = S.zielSuche;
    if (!z) return;
    clearTimeout(z.timer); z.timer = null;
    if (S.syncing) { z.timer = setTimeout(zielNachladen, 800); return; }
    z.versuche++; z.laeuft = true; S.vollAm = 0; // 0 = beim nächsten Abgleich komplett frisch laden
    Promise.resolve(abgleich()).then(() => {
      z.laeuft = false;
      if (S.zielSuche === z && !S.modal) render();
    });
  }
  function zielFehlt(art, id, zurueck, text, warum) {
    const key = art + ':' + id;
    if (!S.zielSuche || S.zielSuche.key !== key) S.zielSuche = { key: key, seit: Date.now(), versuche: 0 };
    const z = S.zielSuche, titel = art === 'abend' ? 'Übung' : art === 'aufgabe' ? 'Aufgabe' : 'Person';
    if (Date.now() - z.seit < ZIEL_WARTEN_MS && navigator.onLine !== false) {
      if (!z.timer && !z.laeuft) z.timer = setTimeout(zielNachladen, z.versuche ? Math.min(3000, Math.max(0, ZIEL_WARTEN_MS - (Date.now() - z.seit))) : 0);
      return kopf(titel, 'wird geladen …', { zurueck: zurueck }) + '<main class="inhalt"><div class="karte ziel-laden" role="status"><div class="fett">Einen Moment bitte …</div>' +
        '<div class="klein">Die App holt gerade die neuesten Daten.</div></div></main>';
    }
    return kopf(titel, 'nicht gefunden', { zurueck: zurueck }) + '<main class="inhalt"><div class="leer">' + esc(text) + '<div class="klein">' + esc(navigator.onLine === false ? 'Kein Internet – bitte später nochmal versuchen.' : warum) + '</div>' +
      '<div class="knopfreihe" style="justify-content:center"><button class="knopf" data-act="ziel-nochmal">Nochmal laden</button><a class="knopf" href="' + zurueck + '">Zur Liste</a></div></div></main>';
  }

  // Seit 0.23.0: #/aufgaben/<ID> (aus der Benachrichtigung) öffnet genau diese Aufgabe im richtigen Reiter
  function zielAufgabe(id) {
    const au = D().Aufgaben.find((a) => a.ID === id);
    if (!au) return zielFehlt('aufgabe', id, '#/aufgaben', 'Diese Aufgabe gibt es nicht (mehr).', 'Vielleicht wurde sie inzwischen gelöscht.');
    S.zielSuche = null;
    S.aufgBereich = aufgBereich(au);
    S.aufgabenTab = au.Erledigt_am ? 'erledigt' : au.An_Nutzer === S.auth.ich.ID ? 'meine' : 'offen';
    S.aufgEinstieg = false;
    try { history.replaceState(null, '', '#/aufgaben'); aktHash = '#/aufgaben'; if (navStapel.length) navStapel[navStapel.length - 1] = '#/aufgaben'; } catch (e) { /* egal */ }
    S.modal = kannSchreiben('aufgaben') ? { typ: 'aufgabe', id: au.ID } : { typ: 'hint', text: au.Titel + (au.Faellig_am ? ' · bis ' + lang(au.Faellig_am) : '') + (au.Beschreibung ? '\n' + au.Beschreibung : '') };
    return seiteAufgaben();
  }

  // ── Personenkarte ───────────────────────────────────────────
  function seitePerson(id) {
    const p = person(id);
    const zielHl = route()[2] || ''; // seit 0.23.0: Ziel aus der Benachrichtigung (z. B. DSGVO/KI) hervorheben
    if (!p) return zielFehlt('person', id, '#/volontaere', 'Diese Person gibt es nicht (mehr).', 'Vielleicht wurde sie inzwischen gelöscht (z. B. eine Testperson aus der FWKO).');
    const pk = punkte(p);
    const schreib = kannSchreiben();
    let h = kopf(name(p), p.Status + (p.Bemerkung_kurz ? ' · ' + p.Bemerkung_kurz : ''), { zurueck: p.Status === 'Abgeschlossen' || p.Status === 'Ausgeschieden' ? '#/historie' : '#/volontaere', hilfe: 'person' }) + '<main class="inhalt">';
    const wa = waLink(p, nachricht(p, naechster(pk)));
    h += '<div class="knopfreihe">' +
      (p.Telefon ? '<a class="knopf" href="tel:' + esc(String(p.Telefon).replace(/[^0-9+]/g, '')) + '">' + ICON.tel.replace('<svg', '<svg width="20" height="20"') + 'Anrufen</a>' : '') +
      (wa ? '<button class="knopf gruen" data-act="erinnern" data-id="' + p.ID + '">' + ICON.wa.replace('<svg', '<svg width="20" height="20"') + 'Erinnern</button>' : '') +
      (p.Status === 'In Ausbildung' && telefonWa(p.Telefon) ? '<button class="knopf" data-act="plan" data-id="' + p.ID + '">Plan schicken</button>' : '') +
      (schreib ? '<button class="knopf" data-act="person-bearbeiten" data-id="' + p.ID + '">' + ICON.stift.replace('<svg', '<svg width="20" height="20"') + 'Bearbeiten</button>' : '') + '</div>';
    if (istTest(p)) {
      h += '<div class="karte gelb"><div class="zeile"><span class="pill s-due">Test</span><span class="fett wachsen">Testeintrag</span></div>' +
        '<div class="klein">Kommt aus dem Testmodus der Tablet-App. Bekommt keine Erinnerungen und zählt nicht im Bericht, in der Anwesenheitsliste und im Export. Nach dem Test bitte löschen.</div>' +
        (schreib ? '<button class="dezent loeschen-link" type="button" data-act="person-loeschen" data-id="' + esc(p.ID) + '" style="align-self:flex-start">Testeintrag löschen</button>' : '') + '</div>';
    }
    if (abwesend(p) || (p.Abwesend_von && p.Abwesend_von > heute())) {
      h += '<div class="hinweis-box"><div>Abwesend ' + lang(p.Abwesend_von) + ' bis ' + lang(p.Abwesend_bis) + (p.Abwesend_Grund ? ' · ' + esc(p.Abwesend_Grund) : '') + '. Erinnerungen sind in dieser Zeit pausiert.</div>' +
        (schreib ? '<div style="display:flex;gap:1rem;margin-top:0.2rem"><button class="dezent mini-link" data-act="abw-bearbeiten" data-id="' + p.ID + '">Bearbeiten</button><button class="dezent mini-link loeschen-link" data-act="abw-entfernen" data-id="' + p.ID + '">Entfernen</button></div>' : '') + '</div>';
    }
    if (p.Status === 'Abgeschlossen' || p.Status === 'Ausgeschieden') {
      h += '<div class="karte ' + (p.Status === 'Abgeschlossen' ? 'gruen' : '') + '"><div class="fett">' + esc(p.Status) + ' am ' + lang(p.Ende_am) + '</div>' +
        (p.Ende_Grund ? '<div>Grund: ' + esc(p.Ende_Grund) + (p.Ende_Kommentar ? ' · ' + esc(p.Ende_Kommentar) : '') + '</div>' : '') +
        (schreib ? '<div class="knopfreihe"><button class="knopf klein-k" data-act="person-bearbeiten" data-id="' + p.ID + '">Angaben korrigieren</button><button class="knopf klein-k" data-act="wieder-aufnehmen" data-id="' + p.ID + '">Wieder aufnehmen</button></div>' : '') + '</div>';
    }
    if (vonFwko(p) && p.Status !== 'Abgeschlossen' && p.Status !== 'Ausgeschieden') h += fwkoBlock(p, schreib);
    else if (vonFwko(p)) h += '<details class="aufklapp"><summary class="abschnitt">Stand bei der FWKO</summary><div class="karte fw-stand">' + fwkoZeilen(p, fwkoStand(p) || {}).map((z) => '<div class="fw-zeile"><span class="wachsen"><b>' + esc(z[1]) + '</b><br><span class="klein">' + esc(z[2]) + '</span></span></div>').join('') + '</div></details>';
    else if (schreib && p.Status === 'Interessent') h += communityFrei(p) ? '<button class="knopf haupt breit" data-act="community" data-id="' + p.ID + '">In Community aufgenommen</button>' : communityGesperrt(p);
    // seit 0.21.0: „Von der FWKO übergeben“ entfällt – die Übergabe ist die Aufnahme in die Community (aus FWKO- oder Volo-App)
    // Punkte (seit 0.21.0: bei Interessenten der FWKO stehen die Unterlagen schon oben im „Stand bei der FWKO“)
    const pkZeigen = p.Status === 'Interessent' && fwkoPflegt(p) && fwkoStand(p) ? pk.filter((x) => !x.anf) : pk;
    if (pkZeigen.length) {
      h += '<div class="abschnitt">' + (p.Status === 'Interessent' ? (fwkoPflegt(p) ? 'Aufnahme (FWKO)' : 'Vor der Community (Stütze)') : 'Ausbildung') + info('Haken setzen mit einem Tipp, das Datum wird automatisch eingetragen. Termine teilst du aus dem Katalog zu.') + '</div><div class="karte" style="gap:0">';
      pkZeigen.forEach((x, i) => {
        const trenn = i < pkZeigen.length - 1 ? 'border-bottom:1px solid #EEE;' : '';
        if (x.anf) {
          const e = erledigung(p.ID, x.anf.ID);
          const hakenSchreib = schreib && !fwkoPflegt(p);
          h += '<div class="zeile' + (zielHl && zielHl === x.anf.ID ? ' ziel-hl' : '') + '" style="padding:0.55rem 0;' + trenn + '"><button class="haken ' + (e ? 'an' : '') + '" ' + (hakenSchreib ? 'data-act="anf" data-id="' + p.ID + '" data-aid="' + x.anf.ID + '"' : 'disabled') + ' aria-label="' + esc(x.anf.Name) + (e ? ' erledigt' : ' offen') + '">' + (e ? '✓' : '') + '</button>' +
            '<div class="wachsen"><div class="fett">' + esc(x.anf.Name) + '</div><div class="klein t-' + x.st + '">' + (e ? 'erledigt am ' + lang(e.Erledigt_am) + (hakenSchreib ? ' <button class="dezent mini-link" data-act="erl-datum" data-eid="' + e.ID + '">Datum ändern</button>' : '') : esc(x.text)) + '</div></div></div>';
        } else {
          h += terminBlock(p, x, trenn, schreib);
        }
      });
      h += '</div>';
    }
    if (p.Status === 'In Ausbildung') {
      const ut = terminStand(p, 'Übungstag');
      h += '<div class="karte" style="gap:0">' + terminBlock(p, ut, '', schreib) + '</div>';
    }
    // Anwesenheit
    const a = anwesenheit(p);
    if (p.Status !== 'Interessent') {
      h += '<div class="abschnitt">Anwesenheit</div><div class="karte"><div class="zeile"><span class="gross">' + a.da + ' von ' + a.von + ' Übungen</span></div>' +
        '<div class="klein">zuletzt ' + (a.letzte ? lang(a.letzte) : 'noch nie') + '</div>' + verlaufDiagramm(p) + '</div>';
    }
    if (p.Bemerkung) h += '<div class="abschnitt">Notiz</div><div class="karte" style="white-space:pre-wrap">' + esc(p.Bemerkung) + '</div>';
    h += '<div class="abschnitt">Kontakt</div><div class="karte" style="gap:0.25rem"><div>Telefon: ' + esc(p.Telefon || '–') + '</div><div>Dienstnummer: ' + esc(p.Dienstnummer || '–') + '</div>' +
      (p.Community_Eintritt ? '<div>In der Community seit ' + lang(p.Community_Eintritt) + '</div>' : '') +
      (p.Daten_weitergeleitet ? '<div>Daten weitergeleitet am ' + lang(p.Daten_weitergeleitet) + '</div>' : '') + (vonFwko(p) ? '<div class="klein">Über die FWKO-App (Freiwilligenkoordination)</div>' : '') +
      (ausDoks(p) ? '<div class="klein">Aus dem Erstgespräch (Tablet) · Vorgang ' + esc(p.Doks_Vorgang) + (istTest(p) ? ' · Testmodus' : '') + '</div>' : '') + '</div>';
    if (schreib && (p.Status === 'In Ausbildung' || p.Status === 'Interessent')) {
      h += '<div class="knopfreihe" style="margin-top:0.5rem">' + (p.Status === 'In Ausbildung' ? '<button class="knopf gruen" data-act="abschliessen" data-id="' + p.ID + '">Abschließen</button>' : '') +
        '<button class="knopf" data-act="ausscheiden" data-id="' + p.ID + '">Ausscheiden</button></div>';
    }
    h += '<div class="abschnitt">Verlauf</div><div class="karte" style="padding:0.25rem 0.875rem">' + verlaufListe(protokollFuerPerson(p), 15) + '</div>';
    h += '</main>' + leiste('volontaere');
    return h;
  }

  function terminBlock(p, x, trenn, schreib) {
    let h = '<div style="padding:0.6rem 0;' + trenn + 'display:flex;flex-direction:column;gap:0.5rem"><div class="zeile"><span class="pill s-' + x.st + '" style="min-width:5.2rem">' + SYM[x.st] + ' ' + esc(x.art) + '</span><div class="wachsen klein t-' + x.st + '" style="font-weight:600">' + esc(x.text) + '</div></div>';
    const z = x.zut;
    if (z) {
      const t = termin(z.Termin_ID);
      const uebernahme = /^Übernahme/i.test(t.Variante || '');
      h += (schreib ? '<button class="bearb-zeile klein' + (x.st === 'reg' ? ' t-reg' : '') + '" data-act="zut-bearbeiten" data-zid="' + z.ID + '" aria-label="Zuteilung bearbeiten"><span class="wachsen">' : '<div class="klein' + (x.st === 'reg' ? ' t-reg' : '') + '" style="padding-left:0.25rem">') + esc((varianteSichtbar(t.Variante) ? t.Variante + ' · ' : '') + lang(t.Beginn) + (t.Ende && t.Ende !== t.Beginn ? '–' + lang(t.Ende) : '')) + (t.Anmeldeschluss ? ' · Anmeldeschluss ' + lang(t.Anmeldeschluss) : '') + (z.Nachmeldung === 'ja' ? ' · Nachmeldung' : '') + (z.Angemeldet_am ? ' · angemeldet am ' + lang(z.Angemeldet_am) : '') + (schreib ? '</span>' + '<span class="stift-hinweis" aria-hidden="true">' + ICON.stift + '</span>' + '</button>' : '</div>');
    }
    if (z && /^Übernahme/i.test((termin(z.Termin_ID) || {}).Variante || '') && x.st !== 'ok') {
      h += '<div class="hinweis-box" style="padding:0.6rem 0.75rem">Datum aus der alten Tabelle übernommen. Stimmt es nicht, wähle hier den richtigen Termin aus dem Katalog.' +
        (schreib ? ' <button class="knopf haupt klein-k" data-act="zuteilen" data-id="' + p.ID + '" data-art="' + esc(x.art) + '" data-ersetzen="1">Termin korrigieren</button>' : '') + '</div>';
    }
    if (schreib) {
      if (z) h += statusWahl(z, x.art);
      if (x.st !== 'ok' && !(x.art === 'Prüfung' && x.st === 'miss' && !z)) h += '<div class="knopfreihe"><button class="knopf" data-act="zuteilen" data-id="' + p.ID + '" data-art="' + esc(x.art) + '">' + (z ? 'Anderer Termin' : 'Termin zuweisen') + '</button></div>';
    } else if (z) {
      h += '<div class="klein">Status: ' + esc(STATUS_TEXT[zutStatus(z)]) + '</div>';
    }
    const frueher = (x.alle || []).filter((y) => y !== z && (!x.zut || y.ID !== x.zut.ID));
    if (frueher.length) {
      h += '<div class="klein">Frühere: ' + frueher.map((y) => { const t = termin(y.Termin_ID); const txt = esc(kurz(t.Beginn) + ' ' + (STATUS_TEXT[y.Ergebnis] || 'offen') + (zahl(y.Antritt) > 1 ? ' (WH' + (zahl(y.Antritt) - 1) + ')' : ''));
        return schreib ? '<button class="bearb-inline" data-act="zut-bearbeiten" data-zid="' + y.ID + '" aria-label="Frühere Zuteilung bearbeiten">' + txt + ' ' + '<span class="stift-hinweis" aria-hidden="true">' + ICON.stift + '</span>' + '</button>' : txt; }).join(' · ') + '</div>';
    }
    return h + '</div>';
  }

  function zutStatus(z) {
    if (['teilgenommen', 'bestanden', 'nicht bestanden', 'verpasst', 'verschoben'].indexOf(z.Ergebnis) >= 0) return z.Ergebnis;
    return z.Angemeldet_am ? 'angemeldet' : 'offen';
  }
  function statusWahl(z, art, voll) {
    let opts = art === 'Prüfung' ? ['offen', 'angemeldet', 'bestanden', 'nicht bestanden'] : ['offen', 'angemeldet', 'teilgenommen'];
    if (voll) opts = opts.concat(['verpasst']);
    const akt = zutStatus(z);
    const t = termin(z.Termin_ID);
    const vorbei = t && (t.Ende || t.Beginn) < heute();
    return '<div class="segment' + (opts.length > 3 ? ' vier' : '') + '" role="radiogroup" aria-label="Status ' + esc(art) + '">' + opts.map((o) =>
      '<button role="radio" aria-checked="' + (akt === o) + '" class="s-' + o.replace(' ', '-') + (akt === o ? ' an' : '') + '" data-act="zut-status" data-zid="' + z.ID + '" data-s="' + o + '">' + STATUS_TEXT[o] + '</button>').join('') + '</div>' +
      (vorbei && (akt === 'offen' || akt === 'angemeldet') ? '<div class="klein t-due" style="font-weight:600">Termin vorbei: bitte Ergebnis setzen</div>' : '');
  }
  // Seit 0.17.0: nach dem Anmeldeschluss fragen, ob die Person rechtzeitig angemeldet war (nur nachgetragen) oder nachgemeldet wird
  function spaetWahl(schluss, versteckt) {
    const r = 'style="width:1.4rem;height:1.4rem;accent-color:#C8001A;flex:none;margin-top:0.1rem"';
    return '<div id="zut-spaet" class="zut-spaet"' + (versteckt ? ' hidden' : '') + '><div class="fett">Anmeldeschluss ist vorbei. Was trifft zu?</div>' +
      '<label class="karte wahl-karte"><input type="radio" name="spaet" value="rechtzeitig" checked ' + r + '><span class="wachsen"><span class="fett" style="display:block">Hat sich rechtzeitig angemeldet</span><span class="klein">Ich trage nur nach</span></span></label>' +
      '<label class="feld" id="zut-datum">Angemeldet am<input type="date" name="angemeldet_am" value="' + esc(schluss && schluss < heute() ? schluss : heute()) + '" max="' + heute() + '"></label>' +
      '<label class="karte wahl-karte"><input type="radio" name="spaet" value="nachmeldung" ' + r + '><span class="wachsen"><span class="fett" style="display:block">Nachmeldung (Ausnahme)</span><span class="klein">Meldet sich erst jetzt an</span></span></label></div>';
  }
  // Seit 0.24.0: vergangener Termin (nur Admin) → gleich das Ergebnis wählen statt der Anmelde-Frage
  function nachtragOpts(art) { return art === 'Prüfung' ? ['bestanden', 'nicht bestanden', 'verpasst'] : ['teilgenommen', 'verpasst']; }
  function nachtragWahl(art, versteckt) {
    const r = 'style="width:1.4rem;height:1.4rem;accent-color:#C8001A;flex:none;margin-top:0.1rem"';
    return '<div id="zut-nachtrag" class="zut-spaet"' + (versteckt ? ' hidden' : '') + '><div class="fett">Der Termin ist vorbei. Wie ist es ausgegangen?</div>' +
      nachtragOpts(art).map((o, i) => '<label class="karte wahl-karte"><input type="radio" name="nachtrag" value="' + o + '"' + (i === 0 ? ' checked' : '') + ' ' + r + '><span class="wachsen fett">' + esc(STATUS_TEXT[o]) + '</span></label>').join('') +
      '<div class="klein">Wird als nachgetragen gespeichert (angemeldet zum Anmeldeschluss). Es kommt keine Erinnerung.</div></div>';
  }
  function spaetLesen(f) {
    const wie = f.get('spaet');
    if (!wie) { toast('Bitte wählen: rechtzeitig angemeldet oder Nachmeldung.'); return null; }
    const am = String(f.get('angemeldet_am') || '');
    if (wie === 'rechtzeitig' && (!/^\d{4}-\d{2}-\d{2}$/.test(am) || am > heute())) { toast('Bitte das Anmeldedatum eintragen (nicht in der Zukunft).'); return null; }
    return wie === 'rechtzeitig' ? { Nachmeldung: 'nein', Angemeldet_am: am } : { Nachmeldung: 'ja' };
  }
  function zutSetzen(zid, s) {
    const z = D().Zuteilungen.find((x) => x.ID === zid);
    if (!z) return;
    const alt = { ID: z.ID, Angemeldet_am: z.Angemeldet_am || '', Ergebnis: z.Ergebnis || 'offen' };
    const neu = { ID: z.ID };
    if (s === 'angemeldet' && !z.Angemeldet_am) {
      const t0 = termin(z.Termin_ID);
      if (t0 && t0.Anmeldeschluss && t0.Anmeldeschluss < heute()) { S.modal = { typ: 'angemeldet-wann', zid: zid }; render(); return; }
    }
    if (s === 'offen') { neu.Angemeldet_am = ''; neu.Ergebnis = 'offen'; }
    else if (s === 'angemeldet') { neu.Angemeldet_am = z.Angemeldet_am || heute(); neu.Ergebnis = 'offen'; }
    else neu.Ergebnis = s;
    if (neu.Ergebnis === alt.Ergebnis && (neu.Angemeldet_am === undefined || neu.Angemeldet_am === alt.Angemeldet_am)) return;
    aendern('Zuteilungen', neu);
    const t = termin(z.Termin_ID);
    S.modal = null;
    if (s === 'bestanden' && t && t.Art === 'Prüfung') S.modal = { typ: 'abschliessen', id: z.Person_ID };
    render();
    const hinweis = s === 'nicht bestanden' ? ' · als Nächstes WH-Termin zuweisen' : s === 'verpasst' ? ' · bitte neuen Termin zuordnen' : '';
    // Der Umschalter selbst ist die Korrektur, daher nur ein dezenter Hinweis ohne „Rückgängig“
    toast((t ? t.Art : 'Termin') + ': ' + STATUS_TEXT[s] + hinweis, null, null, 'dezent');
  }

  function verlaufDiagramm(p) {
    const monate = [];
    const d = new Date(); d.setDate(1);
    for (let i = 5; i >= 0; i--) { const m = new Date(d.getFullYear(), d.getMonth() - i, 1); monate.push(m.getFullYear() + '-' + pad(m.getMonth() + 1)); }
    const werte = monate.map((m) => {
      const ab = D().Uebungsabende.filter((a) => a.Datum && a.Datum.slice(0, 7) === m && a.Datum <= heute());
      const da = anwVonPerson(p.ID).filter((w) => ab.some((a) => a.ID === w.Abend_ID)).length;
      return { m: m, da: da, von: ab.length };
    });
    if (!werte.some((w) => w.von)) return '';
    return '<div class="mini-diagramm" role="img" aria-label="Anwesenheit der letzten 6 Monate">' + werte.map((w) =>
      '<div><span>' + w.da + '/' + w.von + '</span><i style="height:' + (w.von ? Math.max(4, Math.round(w.da / w.von * 100)) : 2) + '%;' + (w.von ? '' : 'background:#E2E2E2') + '"></i><span>' + MONATE[+w.m.slice(5) - 1].slice(0, 3) + '</span></div>').join('') + '</div>';
  }

  function protokollFuerPerson(p) {
    const ids = {}; ids[p.ID] = true;
    D().Erledigungen.forEach((e) => { if (e.Person_ID === p.ID) ids[e.ID] = true; });
    D().Zuteilungen.forEach((z) => { if (z.Person_ID === p.ID) ids[z.ID] = true; });
    D().Anwesenheiten.forEach((w) => { if (w.Person_ID === p.ID) ids[w.ID] = true; });
    const ausQueue = S.queue.filter((o) => o.row && (ids[o.row.ID] || o.row.Person_ID === p.ID)).map(opAlsProtokoll);
    return ausQueue.concat(D().Protokoll.filter((e) => ids[e.Datensatz_ID] || String(e.Datensatz_ID).indexOf(p.ID) >= 0));
  }
  function opAlsProtokoll(o) {
    const felder = o.row ? Object.keys(o.row).filter((k) => schluessel(o.blatt).indexOf(k) < 0) : [];
    return { Zeitpunkt: o.ts, Nutzer: S.auth.ich.Name, Aktion: o.typ === 'delete' ? 'gelöscht' : o.typ === 'signatur' ? 'Unterschrift' : 'geändert', Blatt: o.blatt || 'Anwesenheiten', Datensatz_ID: o.row ? o.row.ID : o.anwesenheitId, Feld: felder.join(', '), Alt: '', Neu: felder.length === 1 ? o.row[felder[0]] : '', _wartet: true };
  }
  const FELDNAMEN = { Erledigt_am: 'erledigt', Angemeldet_am: 'angemeldet', Community_Eintritt: 'Community-Eintritt', Bemerkung_kurz: 'Kurzbemerkung', Abwesend_von: 'abwesend von', Abwesend_bis: 'abwesend bis', Ende_am: 'Ende', Ende_Grund: 'Grund', Unterschrift_Datei: 'Unterschrift', Uebermittelt_am: 'übermittelt' };
  function datensatzName(e) {
    const id = String(e.Datensatz_ID || '');
    const p = person(id); if (p) return name(p);
    const z = S.idx.zutId[id]; if (z) { const t = termin(z.Termin_ID); return (person(z.Person_ID) ? name(person(z.Person_ID)) : '') + (t ? ' · ' + t.Art + ' ' + kurz(t.Beginn) : ''); }
    const er = S.idx.erlId[id]; if (er) { const a = D().Anforderungen.find((x) => x.ID === er.Anforderung_ID); return (person(er.Person_ID) ? name(person(er.Person_ID)) : '') + (a ? ' · ' + a.Name : ''); }
    const w = S.idx.anwId[id]; if (w) { const ab = S.idx.abend[w.Abend_ID]; return (person(w.Person_ID) ? name(person(w.Person_ID)) : '') + (ab ? ' · Übung ' + kurz(ab.Datum) : ''); }
    const ab = S.idx.abend[id]; if (ab) return 'Übung ' + kurz(ab.Datum);
    const t = S.idx.taet[id]; if (t) return 'Tätigkeit ' + kurz(t.Datum) + (t.Bemerkung ? ' · ' + t.Bemerkung : '');
    const tm = termin(id); if (tm) return tm.Art + ' ' + kurz(tm.Beginn);
    const au = D().Aufgaben.find((x) => x.ID === id); if (au) return 'Aufgabe · ' + au.Titel;
    return e.Blatt + ' ' + id;
  }
  function verlaufListe(liste, max) {
    if (!liste.length) return '<div class="leer">Noch keine Einträge.</div>';
    return liste.slice(0, max || 100).map((e, i) => {
      const feld = FELDNAMEN[e.Feld] || e.Feld;
      const aenderung = e.Aktion === 'geändert' && e.Feld ? esc(feld) + ': ' + esc(e.Alt || '–') + ' → ' + esc(e.Neu || '–') : esc(e.Aktion) + (feld ? ' · ' + esc(feld) + (e.Neu ? ' ' + esc(e.Neu) : '') : '');
      const zurueck = !e._wartet && kannSchreiben() && e.Aktion === 'geändert' && e.Feld && ['Personen', 'Zuteilungen', 'Uebungsabende', 'Taetigkeiten', 'Aufgaben', 'Termine', 'Erledigungen'].indexOf(e.Blatt) >= 0;
      return '<div class="verlauf-eintrag"><div class="klein">' + (e._wartet ? 'wartet auf Abgleich' : esc(zeitstempel(e.Zeitpunkt))) + ' · ' + esc(e.Nutzer) + '</div><div><span class="fett">' + esc(datensatzName(e)) + '</span> · ' + aenderung + '</div>' +
        (zurueck ? '<button class="knopf klein-k" style="margin-top:0.35rem;min-height:2.5rem" data-act="zuruecksetzen" data-i="' + i + '" data-blatt="' + esc(e.Blatt) + '" data-id="' + esc(e.Datensatz_ID) + '" data-feld="' + esc(e.Feld) + '" data-alt="' + esc(e.Alt) + '">Zurücksetzen</button>' : '') + '</div>';
    }).join('');
  }

  // ── Historie ────────────────────────────────────────────────
  function seiteHistorie() {
    const jahre = {};
    D().Personen.forEach((p) => { [p.Ende_am, p.Community_Eintritt].forEach((d) => { if (d) jahre[d.slice(0, 4)] = true; }); });
    const liste = Object.keys(jahre).sort().reverse();
    const j = S.histJahr || '';
    const mitWh = (p) => zutVonPerson(p.ID).some((z) => zahl(z.Antritt) > 1);
    let pers = D().Personen.filter((p) => p.Status === 'Abgeschlossen' || p.Status === 'Ausgeschieden');
    if (j) pers = pers.filter((p) => String(p.Ende_am).slice(0, 4) === j);
    if (S.histWh) pers = pers.filter(mitWh);
    pers.sort((a, b) => String(b.Ende_am).localeCompare(String(a.Ende_am)));
    let h = kopf('Historie', '', { zurueck: '#/mehr/auswertungen', hilfe: 'historie' }) + '<main class="inhalt"><div class="wahlzeile">' + wahl('hist-jahr', 'Jahr', [['', 'Alle Jahre']].concat(liste.map((y) => [y, y])), j) +
      wahl('hist-wh', 'Wiederholung', [['', 'Alle'], ['ja', 'Nur mit Wiederholung']], S.histWh ? 'ja' : '') + '</div>';
    if (j) {
      const begonnen = D().Personen.filter((p) => String(p.Community_Eintritt).slice(0, 4) === j);
      const abg = D().Personen.filter((p) => p.Status === 'Abgeschlossen' && String(p.Ende_am).slice(0, 4) === j);
      const aus = D().Personen.filter((p) => p.Status === 'Ausgeschieden' && String(p.Ende_am).slice(0, 4) === j);
      h += '<div class="karte"><div class="fett">' + j + ' in Zahlen</div><div>' + begonnen.length + ' begonnen · ' + abg.length + ' abgeschlossen (davon ' + abg.filter(mitWh).length + ' mit WH) · ' + aus.length + ' ausgeschieden · ' + aktivePersonen().filter((p) => p.Status === 'In Ausbildung').length + ' laufen aktuell</div></div>';
    }
    if (!pers.length) h += '<div class="leer">Keine Einträge.</div>';
    pers.forEach((p) => {
      h += '<a class="karte" href="#/person/' + p.ID + '" style="text-decoration:none;color:inherit"><div class="zeile"><div class="wachsen"><div class="gross">' + esc(name(p)) + '</div><div class="klein">' +
        esc((p.Community_Eintritt ? lang(p.Community_Eintritt) + ' – ' : '') + lang(p.Ende_am)) + (p.Ende_Grund ? ' · ' + esc(p.Ende_Grund) : '') + (mitWh(p) ? ' · mit WH' : '') + '</div></div>' +
        pill(p.Status === 'Abgeschlossen' ? 'ok' : 'open', p.Status) + '</div></a>';
    });
    return h + '</main>' + leiste('volontaere');
  }

  // ── Übungen ────────────────────────────────────────────
  function heuteKarte(a) {
    const n = anwVonAbend(a.ID).length;
    const zs = zusageZahlen(a.ID);
    const kopfZeile = '<div class="zeile"><div class="datum-box rot"><span>HEUTE</span><b>' + esc(a.Von || '') + '</b></div><div class="wachsen"><div class="fett">' + esc(a.Thema || 'Übung') + '</div>' +
      '<div class="klein">' + esc((a.Von || '') + (a.Bis ? '–' + a.Bis : '') + (a.Kursleiter ? ' · ' + a.Kursleiter : '')) + ' · ' + (n ? n + ' anwesend' : zs.ja + ' zugesagt') + '</div></div>' + (a.Abgeschlossen_am ? pill('ok', 'abgeschlossen') : '') + '</div>';
    // Seit 0.17.0: nach dem Abschließen bleibt die Übung antippbar (Anwesenheit ansehen, PDF, „Wieder öffnen“)
    if (a.Abgeschlossen_am) return '<a class="karte heute-karte" href="#/abend/' + a.ID + '" style="text-decoration:none;color:inherit">' + kopfZeile + '<span class="knopf klein-k" style="align-self:flex-start">Ansehen</span></a>';
    return '<div class="karte heute-karte">' + kopfZeile +
      ('<div class="knopfreihe"><a class="knopf haupt klein-k" href="#/abend/' + a.ID + '">Starten</a>' + (kannSchreiben('uebung') ? '<button class="knopf klein-k" data-act="qr" data-id="' + a.ID + '">QR-Code</button>' : '') + '</div>') + '</div>';
  }
  // Seit 0.17.0: Übung morgen oben angepinnt, bis Mitternacht. Nach dem Verschicken grün mit Vermerk.
  function erinnertAm(a) { const e = String(a.Erinnert_am || ''); return e && e.slice(0, 10) >= addTage(a.Datum, -(einstellung('Erinnerung_Uebung_Tage', '1') === '2' ? 2 : 1)) ? e : ''; }
  function morgenKarte(a) {
    const zs = zusageZahlen(a.ID);
    const e = erinnertAm(a);
    const kopfZeile = '<div class="zeile"><div class="datum-box morgen"><span>MORGEN</span><b>' + esc(a.Von || '') + '</b></div><div class="wachsen"><div class="fett">' + esc(a.Thema || 'Übung') + '</div>' +
      '<div class="klein">' + esc((a.Von || '') + (a.Bis ? '–' + a.Bis : '') + (a.Kursleiter ? ' · ' + a.Kursleiter : '')) + ' · ' + zs.ja + ' zugesagt, ' + zs.offen + ' offen</div></div></div>';
    if (e) return '<div class="karte morgen-karte erinnert">' + kopfZeile + '<div><div class="t-ok fett">✓ Erinnerung verschickt</div><div class="klein">' + esc((a.Erinnert_von ? a.Erinnert_von + ', ' : '') + e.slice(11, 16) + ' Uhr') + '</div></div>' +
      '<div class="knopfreihe"><a class="knopf klein-k" href="#/abend/' + a.ID + '">Öffnen</a></div></div>';
    return '<div class="karte morgen-karte">' + kopfZeile + '<div class="knopfreihe">' + (kannSchreiben('uebung') ? '<button class="knopf haupt klein-k" data-act="zusagen" data-id="' + a.ID + '">Erinnerung schicken</button>' : '') +
      '<a class="knopf klein-k" href="#/abend/' + a.ID + '">Öffnen</a></div></div>';
  }
  function erinnertVermerken(id) {
    const a = S.idx.abend[id];
    if (!a || !kannSchreiben('uebung') || a.Datum < heute()) return;
    aendern('Uebungsabende', { ID: id, Erinnert_am: jetztIso(), Erinnert_von: S.auth.ich.Name });
  }
  function seiteAbende() {
    const ab = D().Uebungsabende.slice().sort((a, b) => String(b.Datum).localeCompare(String(a.Datum)));
    const heuteListe = ab.filter((a) => a.Datum === heute());
    const kommend = ab.filter((a) => a.Datum > heute()).reverse();
    const vergangen = ab.filter((a) => a.Datum < heute());
    let h = kopf('Übungen', '', { hilfe: 'abend' }) + '<main class="inhalt">' +
      '<div class="knopfreihe">' + (kannSchreiben('uebung') ? '<button class="knopf" data-act="themenplan">Themenplan teilen</button>' : '') + '<a class="knopf" href="#/anwesenheit">Anwesenheitsverlauf</a></div>';
    const ausw = S.abendAuswahl;
    const zeile = (a) => {
      const n = anwVonAbend(a.ID).length;
      const an = ausw && ausw.has(a.ID);
      const kopfTag = ausw ? '<button type="button" class="karte abend-zeile waehlbar' + (an ? ' gewaehlt' : '') + '" data-act="abend-waehlen" data-id="' + a.ID + '" aria-pressed="' + !!an + '">' : '<a class="karte abend-zeile" href="#/abend/' + a.ID + '" data-lang="' + a.ID + '">';
      return kopfTag.replace('class="karte', 'style="text-decoration:none;color:inherit;flex-direction:row;align-items:center" class="karte') + (ausw ? '<span class="kreis' + (an ? ' an' : '') + '" aria-hidden="true">' + (an ? '✓' : '') + '</span>' : '') + '<div class="datum-box"><span>' + wochentag(a.Datum).toUpperCase() + '</span><b>' + kurz(a.Datum) + '</b></div>' +
        '<div class="wachsen"><div class="fett">' + esc(a.Thema || 'Übung') + '</div><div class="klein">' + esc((a.Von || '') + (a.Bis ? '–' + a.Bis : '') + (a.Kursleiter ? ' · ' + a.Kursleiter : '')) + ' · ' + (a.Datum >= heute() && !n ? zusageZahlen(a.ID).ja + ' zugesagt' : n + ' anwesend') + '</div></div>' +
        (a.Abgeschlossen_am ? (a.Exportiert_am ? pill('ok', 'versendet') : pill('due', 'nicht versendet')) : '') + (ausw ? '</button>' : '</a>');
    };
    if (ausw) {
      h += '<div class="auswahl-leiste"><span class="wachsen">' + ausw.size + ' ausgewählt</span><button class="dezent mini-link" data-act="abend-alle-vergangen">Alle vergangenen</button>' +
        '<button class="dezent mini-link loeschen-link" data-act="abende-loeschen"' + (ausw.size ? '' : ' disabled') + '>Löschen</button><button class="dezent mini-link" data-act="auswahl-ende">Fertig</button></div>';
    } else if (kannSchreiben('uebung') && ab.length) h += '<div class="klein">Tipp: Eine Übung lange drücken (oder <button class="dezent mini-link" data-act="auswahl-start">Auswählen</button>), um mehrere auf einmal zu löschen.</div>';
    if (heuteListe.length) h += '<div class="abschnitt t-miss">Heute</div>' + heuteListe.map(heuteKarte).join('');
    h += '<div class="abschnitt">Geplant</div>' + (kommend.length ? kommend.map(zeile).join('') : '<div class="leer">Keine weitere Übung geplant.' + (kannSchreiben('uebung') ? ' <button class="knopf klein-k" data-act="abend-neu">Übung anlegen</button>' : '') + '</div>');
    // Seit 0.17.0: „Vergangen“ zum Auf- und Zuklappen, mit Jahresfilter und „Weitere anzeigen“ (Zustand je Handy gemerkt)
    const jahre = vergangen.map((a) => String(a.Datum).slice(0, 4)).filter((j, i, l) => j && l.indexOf(j) === i).sort().reverse();
    let jahr = lade('volo.abend.jahr', '');
    if (jahr !== 'alle' && jahre.indexOf(jahr) < 0) jahr = jahre[0] || 'alle';
    const gefiltert = jahr === 'alle' ? vergangen : vergangen.filter((a) => String(a.Datum).slice(0, 4) === jahr);
    const max = S.abendMehr || 20;
    h += '<details class="aufklapp" data-merk="volo.abend.vergangen.auf"' + (lade('volo.abend.vergangen.auf', true) ? ' open' : '') + '><summary class="abschnitt">Vergangen · ' + gefiltert.length + '</summary><div class="aufklapp-liste">';
    if (jahre.length) h += '<div class="wahlzeile">' + wahl('abend-jahr', 'Jahr', jahre.map((j) => [j, j + ' · ' + vergangen.filter((a) => String(a.Datum).slice(0, 4) === j).length + ' Übungen']).concat([['alle', 'Alle Jahre · ' + vergangen.length + ' Übungen']]), jahr) + '</div>';
    h += gefiltert.length ? gefiltert.slice(0, max).map(zeile).join('') : '<div class="klein">Noch keine Übungen erfasst.</div>';
    if (gefiltert.length > max) h += '<button class="knopf" data-act="abend-mehr">Weitere anzeigen (noch ' + (gefiltert.length - max) + ')</button>';
    h += '</div></details>';
    return h + '</main>' + (kannSchreiben('uebung') ? '<button class="fab" data-act="abend-neu">' + ICON.plus + 'Übung</button>' : '') + leiste('abend');
  }
  function anwesenheitVon(abendId, pid) { return (S.idx.anwAbend[abendId] || []).find((w) => w.Person_ID === pid); }
  function seiteAbend(id) {
    const a = S.idx.abend[id];
    if (!a) return zielFehlt('abend', id, '#/abend', 'Diese Übung gibt es nicht (mehr).', 'Vielleicht wurde sie inzwischen gelöscht.');
    const zu = a.Abgeschlossen_am;
    const schreib = kannSchreiben('uebung') && !zu;
    const haeufig = {};
    D().Anwesenheiten.forEach((w) => { haeufig[w.Person_ID] = (haeufig[w.Person_ID] || 0) + 1; });
    const da = anwVonAbend(id);
    const idsDa = {}; da.forEach((w) => { idsDa[w.Person_ID] = w; });
    let pers = aktivePersonen().slice();
    da.forEach((w) => { const p = person(w.Person_ID); if (p && pers.indexOf(p) < 0) pers.push(p); });
    pers.sort((x, y) => (y.Status === 'In Ausbildung') - (x.Status === 'In Ausbildung') || (haeufig[y.ID] || 0) - (haeufig[x.ID] || 0) || name(x).localeCompare(name(y)));
    const fehlend = da.filter((w) => !w.Unterschrift_Datei).length;
    const unbest = da.filter((w) => w.Quelle === 'QR-Check-in' && !w.Bestaetigt_von);
    let h = kopf((wochentag(a.Datum) + ' ' + lang(a.Datum)), 'Übung', { zurueck: '#/abend', hilfe: 'abend' }) + '<main class="inhalt">';
    h += '<div class="karte"><div class="zeile"><div class="wachsen"><div class="gross">' + esc(a.Thema || 'Ohne Thema') + '</div><div class="klein">' + esc((a.Von || '') + (a.Bis ? '–' + a.Bis : '') + (a.Kursleiter ? ' · Leitung: ' + a.Kursleiter : '')) + '</div>' + (teamVon(a).length ? '<div class="klein">Team: ' + esc(teamVon(a).map(nutzerName).join(', ')) + ' · ' + stundenText(uebungDauer(a)) + '</div>' : '') + '</div>' +
      (kannSchreiben('uebung') ? '<button class="rund-icon" style="background:#F0F0F0" data-act="abend-bearbeiten" data-id="' + id + '" aria-label="Übung bearbeiten">' + ICON.stift + '</button>' : '') + '</div>' +
      (kannSchreiben('uebung') ? '<div><button class="dezent mini-link" data-act="abend-kopieren" data-id="' + id + '">Kopieren für nächste Woche</button></div>' : '') +
      '<div class="zeile"><span class="gross" style="font-size:1.6rem">' + da.length + '</span><span class="klein">anwesend' + (fehlend ? ' · ' + fehlend + ' Unterschrift' + (fehlend > 1 ? 'en fehlen' : ' fehlt') : '') + '</span></div></div>';
    if (!zu && kannSchreiben('uebung')) {
      const zs = zusageZahlen(id);
      h += '<div class="knopfreihe"><button class="knopf" data-act="zusagen" data-id="' + id + '">Einladung · ' + zs.ja + ' ✓ ' + zs.nein + ' ✕</button><button class="knopf" data-act="qr" data-id="' + id + '">QR-Code</button></div>';
    }
    if (zu) {
      h += '<div class="karte ' + (a.Exportiert_am ? 'gruen' : 'gelb') + '"><div class="fett">Abgeschlossen am ' + lang(zu) + '</div><div class="klein">' + (a.Exportiert_am ? 'Anwesenheitsliste versendet am ' + lang(a.Exportiert_am) + (a.Exportiert_von ? ' von ' + esc(a.Exportiert_von) : '') : 'Anwesenheitsliste noch nicht versendet') + '</div>' +
        (a.Liste_Datei ? '<div class="klein">Liste als PDF in Drive abgelegt' + (a.Unterschriften_geloescht ? ' · Unterschrift-Bilder gelöscht' : ' · Unterschrift-Bilder werden heute Nacht gelöscht') + '</div>' : '') +
        (kannSchreiben('uebung') ? '<div class="knopfreihe"><button class="knopf haupt" data-act="pdf-abend" data-id="' + id + '">PDF teilen</button><button class="knopf" data-act="abend-oeffnen" data-id="' + id + '">Wieder öffnen</button></div>' + (a.Exportiert_am ? '<button class="dezent mini-link" data-act="versand-zurueck" data-id="' + id + '">Versand-Vermerk zurücknehmen</button>' : '') : '') + '</div>';
    }
    if (schreib && unbest.length) h += '<div class="hinweis-box">' + unbest.length + ' per QR-Code eingecheckt, bitte bestätigen. <button class="knopf haupt klein-k" data-act="alle-bestaetigen" data-id="' + id + '">Alle bestätigen</button></div>';
    h += '<div class="abschnitt">' + (schreib ? 'Antippen, wer da ist' : 'Anwesend') + info('Tippe eine Person an, um sie als anwesend zu markieren. Danach unterschreibt sie mit dem Finger auf deinem Handy. Erst wenn alle unterschrieben haben, lässt sich die Übung abschließen.') + '</div>';
    const antwortVon = {};
    D().Zusagen.forEach((z) => { if (z.Abend_ID === id) antwortVon[z.Person_ID] = z.Antwort; });
    const gruppen = { ja: [], '': [], nein: [] };
    pers.forEach((p) => {
      const w = idsDa[p.ID];
      if (!schreib && !w) return;
      const sig = w && w.Unterschrift_Datei;
      const ant = antwortVon[p.ID] === 'ja' ? 'ja' : antwortVon[p.ID] === 'nein' ? 'nein' : '';
      gruppen[ant].push('<div class="anw ' + (w ? 'an' : '') + '"' + (schreib ? ' role="button" tabindex="0" data-act="anwesend" data-abend="' + id + '" data-id="' + p.ID + '"' : '') + ' aria-pressed="' + !!w + '">' +
        '<span class="kreis ' + (w ? 'an' : '') + '" aria-hidden="true">' + (w ? '✓' : '') + '</span><span class="wachsen"><span class="fett" style="display:block">' + esc(name(p)) + '</span><span class="klein">' + esc(w && w.Quelle === 'QR-Check-in' ? 'per QR-Code' + (w.Bestaetigt_von ? ' · bestätigt' : '') : p.Status === 'Interessent' ? 'Interessent' : (haeufig[p.ID] || 0) + ' Übungen bisher') + zusageMarke(id, p.ID, w) + (w && (w.Von_abweichend || w.Bis_abweichend) ? ' · ' + esc((w.Von_abweichend || a.Von) + '–' + (w.Bis_abweichend || a.Bis)) : '') + '</span></span>' +
        (w ? (sig ? (schreib && w.Quelle === 'QR-Check-in' && !w.Bestaetigt_von ? '<button class="knopf haupt klein-k" data-act="bestaetigen" data-wid="' + w.ID + '">Bestätigen</button>' : '<span class="klein t-ok" style="font-weight:700">unterschrieben</span>') : (schreib ? '<button class="knopf haupt klein-k" data-act="unterschrift" data-wid="' + w.ID + '">Unterschreiben</button>' : '<span class="klein t-miss" style="font-weight:700">Unterschrift fehlt</span>')) : '') +
        (w && schreib ? '<button class="rund-icon" style="width:2.5rem;height:2.5rem;background:#F0F0F0" data-act="zeit-abweichend" data-wid="' + w.ID + '" aria-label="Abweichende Zeit">' + ICON.uhr.replace('currentColor', '#555') + '</button>' : '') + '</div>');
    });
    // Seit 0.15.1: gruppiert nach der Antwort im Zusage-Link, einklappbar wie bei den Dokumenten (Zustand je Handy gemerkt)
    [['ja', 'Zugesagt', true], ['', 'Keine Antwort', true], ['nein', 'Abgesagt', false]].forEach((g) => {
      const l = gruppen[g[0]];
      if (!l.length) return;
      const k = 'volo.abend.auf.' + (g[0] || 'keine');
      h += '<details class="anl doku-gruppe abend-gruppe" data-merk="' + k + '"' + (lade(k, g[2]) ? ' open' : '') + '><summary>' + esc(g[1]) + '<span class="klein doku-zahl">' + l.length + '</span></summary><div class="pub-liste">' + l.join('') + '</div></details>';
    });
    if (schreib) {
      h += '<div class="klein" style="text-align:center">' + (da.length ? (fehlend ? fehlend + ' Unterschrift' + (fehlend > 1 ? 'en fehlen' : ' fehlt') + ' noch' : unbest.length ? unbest.length + ' QR-Check-in' + (unbest.length > 1 ? 's' : '') + ' noch bestätigen' : 'Alle Anwesenden haben unterschrieben') : 'Noch niemand eingetragen') + '</div>' +
        '<button class="knopf haupt breit" data-act="abend-abschliessen" data-id="' + id + '" ' + (!da.length || fehlend || unbest.length ? 'disabled' : '') + '>Übung abschließen</button>';
    }
    return h + '</main>' + leiste('abend');
  }

  // ── Stunden ─────────────────────────────────────────────────
  function seiteStunden() {
    if (!S.monat) S.monat = heute().slice(0, 7);
    const m = S.monat;
    const nutzer = aktiveNutzer();
    const tp = D().Taetigkeit_Personen;
    let eintraege = D().Taetigkeiten.filter((t) => String(t.Datum).slice(0, 7) === m);
    if (S.stdPerson) eintraege = eintraege.filter((t) => tp.some((x) => x.Taetigkeit_ID === t.ID && x.Nutzer_ID === S.stdPerson));
    eintraege.sort((a, b) => String(b.Datum).localeCompare(String(a.Datum)) || String(b.Von).localeCompare(String(a.Von)));
    const [jj, mm] = m.split('-');
    let h = kopf('Stunden', 'Zusatz-Tätigkeiten und Übungen', { hilfe: 'stunden' }) + '<main class="inhalt">';
    h += '<a class="knopf statistik-knopf" href="#/statistik">' + ICON.balken + 'Statistik ansehen</a>';
    h += '<div class="monat"><button data-act="monat" data-d="-1" aria-label="Vormonat">‹</button><span class="gross">' + MONATE[+mm - 1] + ' ' + jj + '</span><button data-act="monat" data-d="1" aria-label="Nächster Monat">›</button></div>';
    h += '<div class="wahlzeile">' + wahl('std-person', 'Person', [['', 'Alle Personen']].concat(nutzer.map((n) => [n.ID, n.Name])), S.stdPerson || '') + '</div>';
    // Summen pro Person
    h += '<div class="abschnitt">Summe ' + MONATE[+mm - 1] + info('Die große Zahl sind die Zusatz-Tätigkeiten: Die kommen ins PDF und werden gebucht. Übungen, bei denen die Person im Team war, stehen darunter nur zur Info – sie sind über die Anwesenheitsliste der Übung schon gebucht. „gesamt“ = Zusatz-Tätigkeiten und Übungen zusammen, nur zum Überblick. Jeder kann die Stunden jeder Person versenden und als übermittelt markieren.') + '</div><div class="karte" style="gap:0">';
    const sichtbar = S.stdPerson ? nutzer.filter((n) => n.ID === S.stdPerson) : nutzer;
    sichtbar.forEach((n, i) => {
      const rows = tp.filter((x) => x.Nutzer_ID === n.ID && S.idx.taet[x.Taetigkeit_ID] && String(S.idx.taet[x.Taetigkeit_ID].Datum).slice(0, 7) === m);
      const ueb = uebungenVon(n.ID, m);
      const summeZ = rows.reduce((s, x) => s + zahl(S.idx.taet[x.Taetigkeit_ID].Stunden), 0), summeU = ueb.reduce((s, a) => s + uebungDauer(a), 0);
      const alle = rows.length && rows.every((x) => x.Uebermittelt_am);
      // Seit 0.17.0: Übungen nur zur Info (über die Anwesenheitsliste gebucht), nicht im PDF – sonst doppelt gebucht
      const nichtVersendet = ueb.filter((a) => !a.Exportiert_am);
      h += '<div class="zeile" style="padding:0.6rem 0;flex-wrap:wrap;' + (i < sichtbar.length - 1 ? 'border-bottom:1px solid #EEE' : '') + '"><div class="wachsen" style="min-width:9rem"><div class="fett">' + esc(n.Name) + '</div><div class="klein">' + rows.length + ' Tätigkeit' + (rows.length === 1 ? '' : 'en') + (rows.length ? ' · zu übermitteln' : '') + (alle ? ' · übermittelt ' + kurz(rows[0].Uebermittelt_am) + (rows[0].Uebermittelt_von ? ' von ' + esc(rows[0].Uebermittelt_von) : '') : '') + '</div>' +
        (ueb.length ? '<div class="klein">' + ueb.length + ' Übung' + (ueb.length === 1 ? '' : 'en') + ' (' + stundenText(summeU) + ') · über Anwesenheitsliste gebucht</div>' : '') +
        (nichtVersendet.length ? '<div style="margin-top:0.2rem">' + pillUmbruch('due', nichtVersendet.length === 1 ? 'Liste ' + kurz(nichtVersendet[0].Datum) + ' nicht versendet' : nichtVersendet.length + ' Listen nicht versendet') + '</div>' : '') + '</div>' +
        '<span class="std-summe"><span class="gross">' + stundenText(summeZ) + '</span><span class="std-gesamt">gesamt ' + stundenText(summeZ + summeU) + '</span></span>' +
        (rows.length && kannSchreiben('stunden') ? '<button class="knopf klein-k' + (alle ? '' : ' haupt') + '" data-act="pdf-stunden" data-id="' + n.ID + '" data-monat="' + m + '">PDF</button>' : '') +
        (rows.length && !alle && kannSchreiben('stunden') ? '<button class="knopf klein-k" data-act="uebermittelt" data-id="' + n.ID + '" aria-label="Ohne PDF als übermittelt markieren">✓</button>' : '') + (alle ? (kannSchreiben('stunden') ? '<button class="pill s-ok pill-knopf" data-act="uebermittelt-zurueck" data-id="' + n.ID + '" title="Zurücknehmen">✓ erledigt</button>' : pill('ok', 'erledigt')) : '') + '</div>';
    });
    h += '</div>';
    if (!S.stdPerson && kannSchreiben('stunden') && stundenPersonen(m).length > 1) h += '<button class="knopf" data-act="stunden-gemeinsam" data-monat="' + m + '">Gemeinsam als ein PDF versenden</button>';
    // Übungen des Monats mit Team und Dauer (antippen öffnet die Übung, dort lässt sich das Team ändern)
    let uebM = D().Uebungsabende.filter((a) => String(a.Datum).slice(0, 7) === m && a.Datum <= heute());
    if (S.stdPerson) uebM = uebM.filter((a) => teamVon(a).indexOf(S.stdPerson) >= 0);
    uebM.sort((a, b) => String(b.Datum).localeCompare(String(a.Datum)));
    if (uebM.length) {
      h += '<div class="abschnitt">Übungen · ' + uebM.length + info('Nur zur Info: Diese Stunden sind über die Anwesenheitsliste der Übung gebucht und stehen nicht im Stunden-PDF. Zählt für alle, die bei der Übung im Team eingetragen sind (ohne Eintrag der Kursleiter). Wer wirklich da war, fragt die App beim Abschließen.') + '</div>';
      uebM.forEach((a) => {
        const team = teamVon(a);
        h += '<a class="liste-eintrag" href="#/abend/' + a.ID + '" style="text-decoration:none;color:inherit"><div class="datum-box"><span>' + wochentag(a.Datum).toUpperCase() + '</span><b>' + kurz(a.Datum) + '</b></div>' +
          '<div class="wachsen"><div class="fett">Übung' + (a.Thema ? ': ' + esc(a.Thema) : '') + '</div><div class="klein">' + esc((a.Von || '') + (a.Bis ? '–' + a.Bis : '') + ' · ' + (team.length ? team.map(nutzerName).join(' & ') : 'kein Team eingetragen')) + '</div>' + (a.Exportiert_am ? '' : '<div style="margin-top:0.2rem">' + pillUmbruch('due', a.Abgeschlossen_am ? 'Liste nicht versendet' : 'nicht abgeschlossen') + '</div>') + '</div><span class="gross">' + stundenText(uebungDauer(a)) + '</span></a>';
      });
    }
    h += '<div class="abschnitt">Zusatz-Tätigkeiten · ' + eintraege.length + '</div>';
    if (!eintraege.length) h += '<div class="leer">Keine Zusatz-Tätigkeiten in diesem Monat.' + (kannSchreiben('stunden') ? ' <button class="knopf klein-k" data-act="taet-neu">Tätigkeit eintragen</button>' : '') + '</div>';
    eintraege.forEach((t) => {
      const wer = tp.filter((x) => x.Taetigkeit_ID === t.ID).map((x) => nutzerName(x.Nutzer_ID));
      h += '<button class="liste-eintrag" ' + (kannSchreiben('stunden') ? 'data-act="taet-bearbeiten" data-id="' + t.ID + '"' : '') + '><div class="datum-box"><span>' + wochentag(t.Datum).toUpperCase() + '</span><b>' + kurz(t.Datum) + '</b></div>' +
        '<div class="wachsen"><div class="fett">' + esc(t.Bemerkung || 'Tätigkeit') + '</div><div class="klein">' + esc((t.Von || '') + (t.Bis ? '–' + t.Bis : '') + ' · ' + wer.join(' & ')) + '</div></div><span class="gross">' + stundenText(zahl(t.Stunden)) + '</span>' + (kannSchreiben('stunden') ? '<span class="stift-hinweis" aria-hidden="true">' + ICON.stift + '</span>' : '') + '</button>';
    });
    return h + '</main>' + (kannSchreiben('stunden') ? '<button class="fab" data-act="taet-neu">' + ICON.plus + 'Tätigkeit</button>' : '') + leiste('stunden');
  }

  // ── Aufgaben ────────────────────────────────────────────────
  // Seit 0.19.0: Aufgaben in Reitern. Übung = gehört zu einer Übung, Feedback = aus dem Feedback nach der Prüfung (ab 1.0.0), Allgemein = alles andere
  const AUFG_REITER = [['uebung', 'Übung'], ['feedback', 'Feedback'], ['allgemein', 'Allgemein']];
  function aufgBereich(a) { return /^feedback:/.test(String(a.Herkunft || '')) ? 'feedback' : a.Abend_ID ? 'uebung' : 'allgemein'; }
  function aufgUeber(a) { return !a.Erledigt_am && a.Faellig_am && a.Faellig_am < heute(); }
  function seiteAufgaben() {
    const ich = S.auth.ich.ID;
    const SICHT = { meine: (a) => a.An_Nutzer === ich && !a.Erledigt_am, vergeben: (a) => a.Von_Nutzer === ich && a.An_Nutzer !== ich && !a.Erledigt_am, offen: (a) => !a.Erledigt_am, erledigt: (a) => !!a.Erledigt_am };
    if (!SICHT[S.aufgabenTab]) S.aufgabenTab = 'meine';
    const tab = S.aufgabenTab;
    const alle = D().Aufgaben;
    const inSicht = alle.filter(SICHT[tab]);
    // Reiter „Feedback“ nur, wenn es solche Aufgaben gibt (kommt mit 1.0.0)
    const reiter = AUFG_REITER.filter((r) => r[0] !== 'feedback' || alle.some((a) => aufgBereich(a) === 'feedback'));
    if (!reiter.some((r) => r[0] === S.aufgBereich)) S.aufgBereich = 'uebung';
    const ueberIn = (b) => (tab === 'erledigt' ? 0 : inSicht.filter((a) => aufgBereich(a) === b && aufgUeber(a)).length);
    if (S.aufgEinstieg) { // beim Öffnen: liegt nur in einem anderen Reiter etwas Überfälliges, diesen zeigen
      S.aufgEinstieg = false;
      if (!ueberIn(S.aufgBereich)) { const r = reiter.find((x) => ueberIn(x[0])); if (r) S.aufgBereich = r[0]; }
    }
    const bereich = S.aufgBereich;
    const zahl = (k) => alle.filter(SICHT[k]).length;
    const meinUeber = alle.filter((a) => a.An_Nutzer === ich && aufgUeber(a)).length;
    let h = kopf('Aufgaben', 'im Team', { hilfe: 'aufgaben' }) + '<main class="inhalt"><div class="zaehler vier" role="group" aria-label="Wessen Aufgaben">' +
      [['meine', 'für mich', zahl('meine') ? (meinUeber ? 'miss' : 'due') : 'open'], ['vergeben', 'vergeben', 'reg'], ['offen', 'alle offen', 'open'], ['erledigt', 'erledigt', 'ok']].map((t) =>
        '<button aria-pressed="' + (tab === t[0]) + '" class="z-' + t[2] + (tab === t[0] ? ' an' : '') + '" data-act="aufg-tab" data-t="' + t[0] + '"><b>' + zahl(t[0]) + '</b> ' + t[1] + '</button>').join('') + '</div>';
    h += '<div class="reiter-wrap"><div class="reiter" role="tablist">' + reiter.map((r) => {
      const n = inSicht.filter((a) => aufgBereich(a) === r[0]).length, u = ueberIn(r[0]);
      return '<button role="tab" aria-selected="' + (bereich === r[0]) + '" class="reiter-t' + (bereich === r[0] ? ' an' : '') + '" data-act="aufg-reiter" data-b="' + r[0] + '"><span class="reiter-name">' + r[1] + '</span>' +
        '<span class="reiter-zahl"><span class="reiter-n">(' + n + ')</span>' + (u ? '<span class="reiter-ueber" aria-label="' + u + ' überfällig">' + u + '</span>' : '') + '</span></button>';
    }).join('') + '</div><div class="reiter-flaeche" role="tabpanel">';
    const liste = inSicht.filter((a) => aufgBereich(a) === bereich)
      .sort((a, b) => tab === 'erledigt' ? String(b.Erledigt_am).localeCompare(String(a.Erledigt_am)) : String(a.Faellig_am || '9').localeCompare(String(b.Faellig_am || '9')));
    if (!liste.length) {
      const was = { uebung: 'zu Übungen', feedback: 'aus dem Feedback', allgemein: 'unter „Allgemein“' }[bereich];
      h += '<div class="leer">' + (tab === 'erledigt' ? 'Noch nichts erledigt ' + was + '.' : tab === 'meine' ? 'Für dich nichts zu tun ' + was + '.' : 'Keine offenen Aufgaben ' + was + '.') +
        (kannSchreiben('aufgaben') && tab !== 'erledigt' ? ' <button class="knopf klein-k" data-act="aufgabe-neu">Aufgabe anlegen</button>' : '') + '</div>';
    }
    const ueber = liste.filter(aufgUeber);
    if (ueber.length && tab !== 'erledigt') h += '<div class="abschnitt t-miss">Überfällig · ' + ueber.length + '</div>' + ueber.map(aufgabeZeile).join('') + (ueber.length < liste.length ? '<div class="abschnitt">Offen</div>' : '');
    liste.filter((a) => ueber.indexOf(a) < 0).forEach((a) => { h += aufgabeZeile(a); });
    h += '</div></div>';
    return h + '</main>' + (kannSchreiben('aufgaben') ? '<button class="fab" data-act="aufgabe-neu">' + ICON.plus + 'Aufgabe</button>' : '') + leiste('aufgaben');
  }

  // ── Verlauf, Termine, Nutzer, Mehr ──────────────────────────
  function seiteVerlauf() {
    const q = S.verlaufFilter.toLowerCase();
    let liste = S.queue.map(opAlsProtokoll).concat(D().Protokoll);
    if (q) liste = liste.filter((e) => (datensatzName(e) + ' ' + e.Nutzer + ' ' + e.Feld + ' ' + e.Neu + ' ' + e.Alt).toLowerCase().indexOf(q) >= 0);
    return kopf('Verlauf', 'Alle Änderungen', { zurueck: '#/mehr/auswertungen', hilfe: 'verlauf' }) + '<main class="inhalt"><label class="suche" style="margin-top:0">' + ICON.lupe + '<input type="search" id="verlauf-suche" placeholder="Name, Person, Feld …" aria-label="Verlauf durchsuchen" value="' + esc(S.verlaufFilter) + '"></label>' +
      '<div class="karte" style="padding:0.25rem 0.875rem" id="verlauf-liste">' + verlaufListe(liste, 150) + '</div><div class="klein">Gezeigt werden die letzten Einträge. Der vollständige Verlauf steht im Blatt „Protokoll“.</div></main>' + leiste('mehr');
  }
  function seiteTermine() {
    let h = kopf('Terminkatalog', '', { zurueck: '#/mehr/vorlagen', hilfe: 'termine' }) + '<main class="inhalt">';
    const vorbei = (t) => String(t.Ende || t.Beginn) < heute();
    const nVorbei = D().Termine.filter((t) => t.Aktiv !== 'nein' && vorbei(t)).length;
    ARTEN.forEach((art) => {
      const ts = D().Termine.filter((t) => t.Art === art && t.Aktiv !== 'nein' && (S.termineAlle || !vorbei(t))).sort((a, b) => String(a.Beginn).localeCompare(String(b.Beginn)));
      h += '<div class="abschnitt">' + esc(art) + '</div>';
      if (!ts.length) h += '<div class="klein">Keine Termine.</div>';
      ts.forEach((t) => {
        const n = zutVonTermin(t.ID).filter((z) => ['verschoben', 'verpasst'].indexOf(z.Ergebnis) < 0).length;
        h += '<' + (kannSchreiben() ? 'button data-act="termin-bearbeiten" data-id="' + t.ID + '"' : 'div') + ' class="karte liste-eintrag" style="flex-direction:row;align-items:center;text-align:left;width:100%;border:0;font:inherit;color:inherit' + (String(t.Ende || t.Beginn) < heute() ? ';opacity:0.6' : '') + '"><div class="wachsen"><div class="fett">' + esc(lang(t.Beginn) + (t.Ende && t.Ende !== t.Beginn ? ' – ' + lang(t.Ende) : '')) + '</div><div class="klein">' + esc([t.Variante, t.Anmeldeschluss ? 'Anmeldeschluss ' + lang(t.Anmeldeschluss) : 'kein Anmeldeschluss'].filter(Boolean).join(' · ')) + '</div></div>' + (n ? pill('reg', n + ' zugeteilt') : '') +
          (kannSchreiben() ? '<span class="stift-hinweis" aria-hidden="true">' + ICON.stift + '</span>' : '') + '</' + (kannSchreiben() ? 'button' : 'div') + '>';
      });
    });
    if (nVorbei) h += '<button class="dezent" data-act="termine-alle">' + (S.termineAlle ? 'Vergangene Termine ausblenden' : 'Vergangene Termine anzeigen (' + nVorbei + ')') + '</button>';
    return h + '</main>' + (kannSchreiben() ? '<button class="fab" data-act="termin-neu">' + ICON.plus + 'Termin</button>' : '') + leiste('mehr');
  }
  function seiteVorlagen() {
    let h = kopf('Nachrichtenvorlagen', '', { zurueck: '#/mehr/vorlagen', hilfe: 'vorlagen' }) + '<main class="inhalt"><div class="klein">Diese Texte schlägt die App beim Erinnern und Teilen vor. Vor dem Senden kannst du sie jedes Mal noch anpassen. Mit „+ Vorlage“ legst du eigene an.</div>';
    const karte = (titel, text, attr, pillHtml) => '<' + (kannSchreiben() ? 'button ' + attr : 'div') + ' class="karte liste-eintrag" style="flex-direction:column;align-items:stretch;text-align:left;width:100%;border:0;font:inherit;color:inherit;gap:0.3rem">' +
      '<div class="zeile"><span class="fett wachsen">' + esc(titel) + '</span>' + (pillHtml || '') + '</div><div class="klein" style="white-space:pre-wrap;color:#3D3D3D">' + esc(text) + '</div></' + (kannSchreiben() ? 'button' : 'div') + '>';
    Object.keys(VORLAGEN_KAT).forEach((k) => {
      const std = VORLAGEN_STANDARD.filter((st) => standardKat(st[1]) === k);
      const eig = eigeneVorlagen(k);
      h += '<div class="abschnitt">' + esc(VORLAGEN_KAT[k].name) + '</div>';
      std.forEach((st) => { const v = D().Vorlagen.find((x) => x.Anlass === st[1]); h += karte(st[1], v ? String(v.Text) : st[2], 'data-act="vorlage-bearbeiten" data-anlass="' + esc(st[1]) + '"', v && String(v.Text) !== st[2] ? pill('reg', 'angepasst') : ''); });
      eig.forEach((v) => { h += karte(v.Anlass, String(v.Text), 'data-act="vorlage-eigen" data-id="' + esc(v.ID) + '"', pill('ok', 'eigene')); });
    });
    return h + '</main>' + (kannSchreiben() ? '<button class="fab" data-act="vorlage-neu">' + ICON.plus + 'Vorlage</button>' : '') + leiste('mehr');
  }
  function bausteine(platz) {
    return '<div class="feld">Textbausteine einfügen<div class="auswahl">' + platz.map((k) => '<button type="button" class="chip baustein" data-act="baustein" data-k="' + k + '">+ ' + esc(PLATZ_TEXT[k] || k) + '</button>').join('') + '</div><span class="klein">Antippen fügt den Baustein an der Cursor-Stelle ein. Beim Senden wird er durch den echten Wert ersetzt.</span></div>';
  }
  function einladungNachricht(L) {
    const code = (L.link.match(/einladung=([a-z0-9]+)/i) || [])[1] || '';
    return 'Hallo ' + L.name + '! Hier ist deine Einladung zur Volo-App der RK-Ortsstelle Seiersberg (gilt 48 Stunden, nur einmal verwendbar).\n\n' +
      'iPhone (Safari):\n1. Link öffnen: ' + L.link + '\n2. Unten auf Teilen tippen (Quadrat mit Pfeil) → „Zum Home-Bildschirm“ → „Hinzufügen“.\n3. Die App über das neue Symbol am Startbildschirm öffnen und den Code ' + code + ' eingeben.\n4. Eine 4-stellige PIN festlegen – fertig.\n\n' +
      'Android (Chrome):\n1. Link öffnen: ' + L.link + '\n2. Eine 4-stellige PIN festlegen.\n3. Menü ⋮ oben rechts → „App installieren“ (oder „Zum Startbildschirm hinzufügen“).\n\n' +
      'Ab dann die App immer über das Symbol am Startbildschirm öffnen. Bei Fragen einfach melden!';
  }
  function seiteNutzer() {
    if (!istAdmin()) return kopf('Nutzer', '', { zurueck: '#/mehr/team' }) + '<main class="inhalt"><div class="leer">Nur für den Admin.</div></main>';
    let h = kopf('Nutzerkonten', '', { zurueck: '#/mehr/team', hilfe: 'nutzer' }) + '<main class="inhalt">';
    if (S.einladungLink) {
      const L = S.einladungLink, code = (L.link.match(/einladung=([a-z0-9]+)/i) || [])[1] || '';
      h += '<div class="karte gelb"><div class="fett">Einladung für ' + esc(L.name) + '</div><div class="klein">Gültig bis ' + esc(zeitstempel(L.bis)) + ', nur einmal verwendbar. Code: <b>' + esc(code) + '</b></div><div style="word-break:break-all;font-size:0.9rem">' + esc(L.link) + '</div>' +
        '<details class="aufklapp"><summary class="klein fett">Nachricht mit Installationsanleitung ansehen</summary><div class="klein" style="white-space:pre-wrap;color:#3D3D3D;margin-top:0.4rem">' + esc(einladungNachricht(L)) + '</div></details>' +
        '<div class="knopfreihe"><a class="knopf haupt" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(einladungNachricht(L)) + '">Per WhatsApp schicken</a><button class="knopf" data-act="kopieren" data-text="' + esc(einladungNachricht(L)) + '">Kopieren</button></div></div>';
    }
    D().Nutzer.filter((n) => n.Aktiv !== 'geloescht').forEach((n) => {
      h += '<div class="karte"><div class="zeile"><div class="wachsen"><div class="gross">' + esc(n.Name) + '</div><div class="klein">' + esc(n.Rolle) + (n.Aktiv === 'nein' ? ' · gesperrt' : '') + (rollenText(n.Rolle) ? '<br>' + esc(rollenText(n.Rolle)) : '') + '</div></div></div>' +
        '<div class="knopfreihe"><button class="knopf" data-act="einladen" data-id="' + n.ID + '">' + (n.Aktiv === 'nein' ? 'Neu einladen' : 'Gerät hinzufügen') + '</button>' +
        '<button class="knopf" data-act="nutzer-name" data-id="' + n.ID + '">Name ändern</button>' +
        (n.ID !== S.auth.ich.ID ? '<button class="knopf" data-act="nutzer-rolle" data-id="' + n.ID + '">Rolle ändern</button>' : '') +
        (n.ID !== S.auth.ich.ID && n.Aktiv !== 'nein' ? '<button class="knopf" data-act="sperren" data-id="' + n.ID + '">Sperren</button>' : '') +
        '</div>' + (n.ID !== S.auth.ich.ID ? '<button class="dezent loeschen-link" type="button" data-act="nutzer-loeschen" data-id="' + n.ID + '">Nutzer löschen</button>' : '') + '</div>';
    });
    h += '<div class="klein">Einladungen, Sperren und Löschen brauchen eine Internetverbindung. Gelöschte Nutzer mit eingetragenen Stunden bleiben in Nachweisen und Statistik mit Namen erhalten.</div>';
    return h + '</main><button class="fab" data-act="nutzer-neu">' + ICON.plus + 'Nutzer</button>' + leiste('mehr');
  }
  const MEHR_BEREICHE = [
    ['geraet', 'Mein Gerät', 'Benachrichtigungen, Schrift, Abgleich, PIN ändern, Abmelden', () => true],
    ['dokumente', 'Dokumente', 'Ordner aus Google Drive', () => true, '#/dokumente'],
    ['uebungen', 'Übungen', 'Standardzeiten, Hinweis „nicht versendet“', () => kannSchreiben()],
    ['erinnern', 'Erinnerungen', 'Benachrichtigungen: wann und wer woran', () => PUSH_ROLLEN.indexOf(S.auth.ich.Rolle) >= 0],
    ['vorlagen', 'Vorlagen & Kataloge', 'Terminkatalog, Nachrichtenvorlagen', () => true],
    ['auswertungen', 'Auswertungen', 'Bericht, Historie, Statistik, Verlauf', () => true],
    ['team', 'Team', 'Nutzerkonten einladen und verwalten', () => istAdmin()],
    ['hilfe', 'Hilfe', 'Anleitung, Versionen', () => true],
  ];
  const PUSH_THEMEN = [['fristen', 'Fristen der Volontäre', 'DSGVO/KI, Anmeldeschluss, Ergebnis eintragen'], ['uebung', 'Übung morgen und heute', 'Erinnerung an die Community, QR-Code bereithalten'],
    ['versand', 'Anwesenheitsliste nicht versendet', 'nach den eingestellten Tagen, dann montags'], ['aufgaben', 'Eigene Aufgaben fällig', 'am Vortag, am Tag selbst, überfällig montags'],
    ['stunden', 'Stunden nicht übermittelt', 'am 1. und 5. für den Vormonat'], ['neue_aufgabe', 'Neue Aufgabe zugewiesen', 'sofort'],
    ['erstgespraech', 'Neu aus dem Erstgespräch', 'Praktikant am Tablet erfasst, sofort', ['Admin', 'Übungsleiter']]];
  const PUSH_ROLLEN = ['Admin', 'Übungsleiter', 'Support'];
  function pushRegeln() {
    let r = {}; try { r = JSON.parse(einstellung('Push_Regeln', '{}')) || {}; } catch (e) { r = {}; }
    const o = {}; PUSH_THEMEN.forEach((t) => { o[t[0]] = Array.isArray(r[t[0]]) ? r[t[0]].filter((x) => PUSH_ROLLEN.indexOf(x) >= 0) : (t[3] || PUSH_ROLLEN).slice(); }); return o;
  }
  // ── Erinnerungen (seit 0.23.0) ────────────────────────────
  const ERI_UEBER = [['mo', 'jeden Montag'], ['mo-do', 'Montag und Donnerstag'], ['taeglich', 'jeden Tag'], ['nie', 'nicht wiederholen']];
  const ERI_ANMELD = [['14,3', '14 und 3 Tage vorher'], ['21,7,3', '21, 7 und 3 Tage vorher'], ['7,3', '7 und 3 Tage vorher'], ['3', 'nur 3 Tage vorher']];
  const ERI_UEBUNG = [['1', 'am Vortag'], ['2', '2 Tage vorher']];
  const ERI_AUFG = [['vortag', 'am Vortag und am Tag selbst'], ['tag', 'nur am Tag selbst']];
  const ERI_STUNDEN = [['1,5', 'am 1. und am 5.'], ['1', 'nur am 1.'], ['1,10', 'am 1. und am 10.']];
  const ERI_UHR = Array.from({ length: 17 }, (_, i) => pad(i + 5) + ':00').map((u) => [u, u + ' Uhr']);
  function eriText(liste, v) { const o = liste.find((x) => x[0] === String(v)); return o ? o[1] : String(v); }
  function dsgvoStandard() { const a = D().Anforderungen.find((x) => /DSGVO/.test(x.Name || '')); return String(zahl(a && a.Erinnerung_Tage) || 14); }
  function eriWerte() {
    return {
      Erinnerung_Uhrzeit: einstellung('Erinnerung_Uhrzeit', '07:00'), Erinnerung_Ueberfaellig: einstellung('Erinnerung_Ueberfaellig', 'mo'),
      Erinnerung_DSGVO_Tage: einstellung('Erinnerung_DSGVO_Tage', dsgvoStandard()), Anmeldung_Erinnerung_Tage: einstellung('Anmeldung_Erinnerung_Tage', '14,3'),
      Erinnerung_Uebung_Tage: einstellung('Erinnerung_Uebung_Tage', '1'), Export_nicht_versendet_Tage: einstellung('Export_nicht_versendet_Tage', '2'),
      Erinnerung_Aufgaben: einstellung('Erinnerung_Aufgaben', 'vortag'), Erinnerung_Stunden_Tage: einstellung('Erinnerung_Stunden_Tage', '1,5'),
    };
  }
  function eriStandard() {
    return { Erinnerung_Uhrzeit: '07:00', Erinnerung_Ueberfaellig: 'mo', Erinnerung_DSGVO_Tage: dsgvoStandard(), Anmeldung_Erinnerung_Tage: '14,3', Erinnerung_Uebung_Tage: '1',
      Export_nicht_versendet_Tage: '2', Erinnerung_Aufgaben: 'vortag', Erinnerung_Stunden_Tage: '1,5' };
  }
  function eriTitel(t) { if (t === 'morgen') return 'Morgen-Zusammenfassung'; const x = PUSH_THEMEN.find((y) => y[0] === t); return x ? x[1] : t; }
  function eriZeilen(t) {
    const w = eriWerte();
    const tage = (n) => n + (String(n) === '1' ? ' Tag' : ' Tage');
    switch (t) {
      case 'morgen': return [['Uhrzeit', w.Erinnerung_Uhrzeit + ' Uhr, nur wenn etwas ansteht'], ['Überfälliges', eriText(ERI_UEBER, w.Erinnerung_Ueberfaellig) + (w.Erinnerung_Ueberfaellig === 'nie' ? '' : ' nochmal')]];
      case 'fristen': return [['DSGVO/KI', tage(w.Erinnerung_DSGVO_Tage) + ' nach der Community; fällig 30 Tage nach „Daten weitergeleitet“'],
        ['Kurs­anmeldung', eriText(ERI_ANMELD, w.Anmeldung_Erinnerung_Tage).replace('vorher', 'vor Anmeldeschluss') + ', dazu am Vortag und am Tag selbst'], ['Ergebnis', 'am Tag nach Kurs bzw. Prüfung']];
      case 'uebung': return [[w.Erinnerung_Uebung_Tage === '2' ? '2 Tage vorher' : 'Vortag', 'Erinnerung an die Community (entfällt, wenn verschickt)'], ['Am Tag', 'QR-Code bereithalten']];
      case 'versand': return [['Wann', tage(w.Export_nicht_versendet_Tage) + ' nach dem Abschließen']];
      case 'aufgaben': return [['Wann', eriText(ERI_AUFG, w.Erinnerung_Aufgaben)]];
      case 'stunden': return [['Wann', eriText(ERI_STUNDEN, w.Erinnerung_Stunden_Tage) + ' des Monats, für den Vormonat']];
      case 'neue_aufgabe': return [['Wann', 'sofort · öffnet die Aufgabe']];
      case 'erstgespraech': return [['Wann', 'sofort · öffnet die Personenkarte']];
      default: return [];
    }
  }
  function eriKarte(t) {
    const titel = eriTitel(t), rollen = t === 'morgen' ? null : pushRegeln()[t];
    return '<div class="karte eri-karte"><div class="zeile"><div class="fett wachsen">' + esc(titel) + '</div>' +
      (istAdmin() ? '<button class="zahnrad" data-act="eri-einstellen" data-t="' + t + '" aria-label="' + esc(titel) + ' einstellen">' + ICON.zahnrad + '</button>' : '') + '</div>' +
      eriZeilen(t).map((z) => '<div class="eri-wann"><b>' + esc(z[0]) + '</b><span>' + esc(z[1]) + '</span></div>').join('') +
      (rollen ? '<div class="eri-an">an: ' + esc(rollen.length ? rollen.map((r) => r === 'Support' ? 'Support (Team)' : r).join(' · ') : 'niemand') + (rollen.indexOf(S.auth.ich.Rolle) >= 0 ? ' · <b>auch du</b>' : '') + '</div>' : '') + '</div>';
  }
  function eriFenster(t) {
    const w = eriWerte();
    const sel = (label, name, opts, hinweis) => auswahlFeld(label, name, opts, w[name]) + (hinweis ? '<div class="klein" style="margin-top:-0.4rem">' + esc(hinweis) + '</div>' : '');
    const fest = (label, text) => '<div class="feld">' + esc(label) + '<div style="font-weight:600;font-size:1.02rem">' + esc(text) + '</div></div>';
    const dsgvo = ['7', '10', '14', '21']; if (dsgvo.indexOf(w.Erinnerung_DSGVO_Tage) < 0) dsgvo.push(w.Erinnerung_DSGVO_Tage);
    const liste = ['1', '2', '3', '4', '5', '7']; if (liste.indexOf(w.Export_nicht_versendet_Tage) < 0) liste.push(w.Export_nicht_versendet_Tage);
    let f = '';
    if (t === 'morgen') f = sel('Uhrzeit', 'Erinnerung_Uhrzeit', ERI_UHR, 'Kommt nur, wenn etwas ansteht.') + sel('Was überfällig ist, nochmal erinnern', 'Erinnerung_Ueberfaellig', ERI_UEBER);
    else if (t === 'fristen') f = sel('DSGVO/KI-Schulung: erinnern nach der Community', 'Erinnerung_DSGVO_Tage', dsgvo.map((n) => [n, n + ' Tage danach']), 'Fällig bleibt 30 Tage nach „Daten weitergeleitet“.') +
      sel('Kursanmeldung erinnern', 'Anmeldung_Erinnerung_Tage', ERI_ANMELD, 'Dazu immer am Vortag und am Tag selbst.') + fest('Ergebnis eintragen', 'am Tag nach Kurs bzw. Prüfung');
    else if (t === 'uebung') f = sel('Erinnerung an die Community', 'Erinnerung_Uebung_Tage', ERI_UEBUNG, 'Entfällt, sobald „Erinnerung verschickt“ ist.') + fest('QR-Code bereithalten', 'am Tag der Übung');
    else if (t === 'versand') f = sel('Erinnern', 'Export_nicht_versendet_Tage', liste.map((n) => [n, n + (n === '1' ? ' Tag' : ' Tage') + ' nach dem Abschließen']));
    else if (t === 'aufgaben') f = sel('Erinnern', 'Erinnerung_Aufgaben', ERI_AUFG);
    else if (t === 'stunden') f = sel('Erinnern (für den Vormonat)', 'Erinnerung_Stunden_Tage', ERI_STUNDEN);
    else f = fest('Erinnern', t === 'neue_aufgabe' ? 'sofort · öffnet die Aufgabe' : 'sofort · öffnet die Personenkarte');
    const regeln = pushRegeln();
    const wer = t === 'morgen' ? '' : '<div class="feld">Wer bekommt es?<div class="seg-wahl" role="group" aria-label="Wer bekommt es?">' + PUSH_ROLLEN.map((r) =>
      '<label><input type="checkbox" class="sr" name="rolle" value="' + esc(r) + '"' + (regeln[t].indexOf(r) >= 0 ? ' checked' : '') + '><span>' + esc(r) + '</span></label>').join('') + '</div></div>';
    return fenster(eriTitel(t), '<form data-form="einst-eri" style="display:flex;flex-direction:column;gap:0.75rem"><div class="klein">Einstellen · gilt für alle</div>' + f + wer +
      '<div class="knopfreihe" style="align-items:center"><button class="dezent" type="button" data-act="eri-standard" style="flex:none">Standard</button><button class="knopf haupt" type="submit">Speichern</button></div></form>');
  }
  function seiteMehr(teil) {
    const eintrag = (href, text, extra) => '<a href="' + href + '"><span class="wachsen">' + text + (extra ? '<span class="klein" style="display:block;font-weight:500">' + esc(extra) + '</span>' : '') + '</span><span class="pfeil">›</span></a>';
    const bereich = MEHR_BEREICHE.find((b) => b[0] === teil && b[3]() && !b[4]);
    if (!bereich) {
      let h = kopf('Mehr', S.auth.ich.Name + ' · ' + S.auth.ich.Rolle, { hilfe: 'mehr' }) + '<main class="inhalt"><div class="klein">Einstellungen, Auswertungen, Vorlagen und Hilfe.</div><div class="karte menue" style="padding:0 0.875rem">' +
        MEHR_BEREICHE.filter((b) => b[3]()).map((b) => eintrag(b[4] || '#/mehr/' + b[0], esc(b[1]), b[2])).join('') + '</div>';
      return h + '</main>' + leiste('mehr');
    }
    let h = kopf(bereich[1], 'Mehr', { zurueck: '#/mehr', hilfe: 'mehr' }) + '<main class="inhalt">';
    const menue = (liste) => '<div class="karte menue" style="padding:0 0.875rem">' + liste.join('') + '</div>';
    if (teil === 'geraet') {
      const schrift = lade(LS.schrift, 1);
      h += '<div class="abschnitt">Benachrichtigungen</div>' + pushKarte();
      h += '<div class="abschnitt">Schriftgröße</div><div class="auswahl">' + [1, 2, 3].map((x) => '<button class="chip ' + (schrift === x ? 'an' : '') + '" data-act="schrift" data-s="' + x + '" style="font-size:' + (0.85 + x * 0.12) + 'rem">' + ['Normal', 'Groß', 'Sehr groß'][x - 1] + '</button>').join('') + '</div>';
      h += '<div class="abschnitt">Abgleich</div><div class="karte"><div>' + (S.letzterSync ? 'Zuletzt abgeglichen: ' + esc(zeitstempel(S.letzterSync)) : 'Noch nicht abgeglichen') + '</div>' +
        '<div class="klein">' + S.queue.length + ' Änderung' + (S.queue.length === 1 ? '' : 'en') + ' warten' + (S.syncFehler ? ' · Fehler: ' + esc(S.syncFehler) : '') + '</div>' +
        '<button class="knopf" data-act="abgleich">Jetzt abgleichen</button>' +
        (S.fehlerOps.length ? '<div class="hinweis-box" style="background:#FCE4E4;color:#7A1018">' + S.fehlerOps.length + ' Änderung(en) wurden abgelehnt, zuletzt: ' + esc(S.fehlerOps[S.fehlerOps.length - 1].fehler) + ' <button class="knopf klein-k" data-act="fehler-leeren">Ausblenden</button></div>' : '') + '</div>';
      h += '<div class="abschnitt">Gerät</div>' + menue(['<button data-act="einfuehrung">Kurze Einführung<span class="pfeil">›</span></button>', '<button data-act="pin-aendern">PIN ändern<span class="pfeil">›</span></button>', '<button data-act="abmelden" style="color:#A3141E">Dieses Gerät abmelden</button>']);
    } else if (teil === 'uebungen') {
      h += '<div class="klein">Gilt für alle. Ändern dürfen Admin und Übungsleiter, braucht Internet.</div>' +
        '<form data-form="einst-uebungen" class="karte" style="gap:0.75rem"><div class="fett">Standardzeit neuer Übungen</div><div class="felder2">' + feld('von', 'Uebungsabend_Von', einstellung('Uebungsabend_Von', '18:00'), 'time', 'required') + feld('bis', 'Uebungsabend_Bis', einstellung('Uebungsabend_Bis', '20:00'), 'time', 'required') + '</div>' +
        feld('Hinweis „Anwesenheitsliste nicht versendet“ nach … Tagen', 'Export_nicht_versendet_Tage', einstellung('Export_nicht_versendet_Tage', '2'), 'number', 'min="1" max="30" required inputmode="numeric"') +
        '<button class="knopf haupt breit" type="submit">Speichern</button></form>';
    } else if (teil === 'erinnern') {
      // Seit 0.23.0: Karten zeigen für alle, wann und an wen erinnert wird; der Admin stellt über das Zahnrad ein
      if (istAdmin()) h += '<button class="bearb-zeile" data-act="eri-fwko" style="background:#fff;border-radius:16px;padding:0.75rem 0.875rem;min-height:3.5rem"><span class="wachsen"><span class="fett" style="display:block">Handynummer der FWKO</span><span class="klein">' + esc(fwkoTelefon() || 'noch nicht eingetragen') + ' · für „FWKO erinnern“</span></span><span class="stift-hinweis" aria-hidden="true">' + ICON.stift + '</span></button>';
      h += '<div class="klein">' + (istAdmin() ? 'Gilt für alle Geräte mit eingeschalteten Benachrichtigungen. Einstellen über das Zahnrad, braucht Internet.' : 'Festgelegt vom Admin. Einschalten auf diesem Handy unter „Mein Gerät“.') + '</div>';
      h += eriKarte('morgen');
      h += '<div class="abschnitt">Wann und an wen</div>' + PUSH_THEMEN.map((t) => eriKarte(t[0])).join('');
    } else if (teil === 'vorlagen') {
      h += menue([eintrag('#/termine', 'Terminkatalog', 'Kurse, Übungstage, Prüfungen mit Anmeldeschluss'), eintrag('#/vorlagen', 'Nachrichtenvorlagen', 'Texte für Erinnerungen und Einladungen')]);
    } else if (teil === 'auswertungen') {
      h += menue([(darfBericht() ? eintrag('#/bericht', 'Bericht', 'Jahresübersicht als PDF') : ''), eintrag('#/historie', 'Historie und Statistik', 'Abgeschlossene und ausgeschiedene Volontäre'), eintrag('#/statistik', 'Statistik der Stunden', 'Auch als Excel-Datei'), eintrag('#/anwesenheit', 'Anwesenheitsverlauf'), eintrag('#/verlauf', 'Verlauf aller Änderungen')]);
    } else if (teil === 'team') {
      h += menue([eintrag('#/nutzer', 'Nutzerkonten', D().Nutzer.filter((n) => n.Aktiv !== 'geloescht').length + ' Konten')]);
    } else if (teil === 'hilfe') {
      h += menue([eintrag('#/anleitung', 'Anleitung der App'), eintrag('#/versionen', 'Versionen', 'Version ' + APP_VERSION)]);
    }
    return h + '</main>' + leiste('mehr');
  }


  // ── Statistik Stunden ──────────────────────────────────────
  // Farben je Person fest nach Reihenfolge im Blatt „Nutzer“ (nie nach Rang): geprüfte Palette, Farbsehschwäche-tauglich
  const FARBEN = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647'];
  const MON_K = ['Jän', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
  function zahlText(n) { return (Math.round(n * 10) / 10).toLocaleString('de-AT'); }
  function statDaten() {
    const reihen = [];
    D().Taetigkeit_Personen.forEach((x) => {
      const t = S.idx.taet[x.Taetigkeit_ID];
      if (!t || !t.Datum) return;
      reihen.push({ d: String(t.Datum), nid: x.Nutzer_ID, j: String(t.Datum).slice(0, 4), m: +String(t.Datum).slice(5, 7), h: zahl(t.Stunden), tid: t.ID, was: String(t.Bemerkung || '').trim(), art: 'zusatz' });
    });
    // Übungen: zählen für jedes Team-Mitglied
    D().Uebungsabende.forEach((a) => {
      if (!a.Datum || a.Datum > heute()) return;
      teamVon(a).forEach((nid) => reihen.push({ d: String(a.Datum), thema: a.Thema || '', nid: nid, j: String(a.Datum).slice(0, 4), m: +String(a.Datum).slice(5, 7), h: uebungDauer(a), tid: 'U-' + a.ID, was: 'Übungen', art: 'uebung' }));
    });
    const art = S.statArt || '';
    if (art) { for (let i = reihen.length - 1; i >= 0; i--) if (reihen[i].art !== art) reihen.splice(i, 1); }
    const proT = {}; reihen.forEach((r) => { proT[r.tid] = (proT[r.tid] || 0) + 1; });
    reihen.forEach((r) => { r.gemeinsam = proT[r.tid] > 1; });
    const farbe = {};
    D().Nutzer.forEach((n, i) => { farbe[n.ID] = FARBEN[i % FARBEN.length]; });
    const leute = D().Nutzer.filter((n) => reihen.some((r) => r.nid === n.ID));
    const jahre = Array.from(new Set(reihen.map((r) => r.j))).sort();
    return { reihen: reihen, farbe: farbe, leute: leute, jahre: jahre };
  }
  function legende(leute, farbe, werte) {
    return '<div class="legende">' + leute.map((n) => '<span><i style="background:' + farbe[n.ID] + '"></i>' + esc(n.Name) + (werte ? ' <b>' + zahlText(werte[n.ID] || 0) + ' h</b>' : '') + '</span>').join('') + '</div>';
  }
  function schoeneSkala(max) {
    if (max <= 0) return { max: 4, schritt: 1 };
    const roh = max / 4, p10 = Math.pow(10, Math.floor(Math.log10(roh)));
    const schritt = [1, 2, 2.5, 5, 10].map((f) => f * p10).find((v) => v >= roh) || 10 * p10;
    return { max: Math.ceil(max / schritt) * schritt, schritt: schritt };
  }
  function rundOben(x, y, w, h, r) {
    r = Math.min(r, w / 2, h);
    return 'M' + x + ',' + (y + h) + 'V' + (y + r) + 'Q' + x + ',' + y + ' ' + (x + r) + ',' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) + 'V' + (y + h) + 'Z';
  }
  function achse(W, H, L, T, B, skala, einheit) {
    let g = '';
    for (let v = 0; v <= skala.max + 1e-9; v += skala.schritt) {
      const y = T + (H - T - B) * (1 - v / skala.max);
      g += '<line x1="' + L + '" x2="' + W + '" y1="' + y + '" y2="' + y + '" stroke="#E7E5E2" stroke-width="1"/>' +
        '<text x="' + (L - 6) + '" y="' + (y + 4) + '" text-anchor="end" class="ax">' + zahlText(v) + (v === skala.max && einheit ? ' ' + einheit : '') + '</text>';
    }
    return g;
  }
  // Gestapelte Monatsbalken
  function diagrammMonate(d, jahr, leute) {
    const W = 340, H = 190, L = 34, T = 10, B = 22;
    const werte = MON_K.map((_, i) => { const o = {}; leute.forEach((n) => { o[n.ID] = 0; }); d.reihen.forEach((r) => { if (r.j === jahr && r.m === i + 1 && o[r.nid] !== undefined) o[r.nid] += r.h; }); return o; });
    const summen = werte.map((o) => Object.values(o).reduce((a, b) => a + b, 0));
    const skala = schoeneSkala(Math.max.apply(null, summen));
    const sp = (W - L) / 12, bw = Math.min(18, sp - 6);
    let g = achse(W, H, L, T, B, skala, 'h');
    werte.forEach((o, i) => {
      const x = L + i * sp + (sp - bw) / 2;
      let y0 = H - B;
      const teile = leute.filter((n) => o[n.ID] > 0);
      teile.forEach((n, k) => {
        const h = (H - T - B) * o[n.ID] / skala.max;
        const y = y0 - h;
        g += k === teile.length - 1 ? '<path d="' + rundOben(x, y, bw, h, 4) + '" fill="' + d.farbe[n.ID] + '"/>' : '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + h + '" fill="' + d.farbe[n.ID] + '"/>';
        if (k < teile.length - 1) g += '<line x1="' + x + '" x2="' + (x + bw) + '" y1="' + y + '" y2="' + y + '" stroke="#fff" stroke-width="2"/>';
        y0 = y;
      });
      const tip = MON_K[i] + ' ' + jahr + ': ' + zahlText(summen[i]) + ' h' + (leute.length > 1 ? ' (' + leute.filter((n) => o[n.ID]).map((n) => n.Name + ' ' + zahlText(o[n.ID])).join(', ') + ')' : '');
      g += '<rect x="' + (L + i * sp) + '" y="' + T + '" width="' + sp + '" height="' + (H - T) + '" fill="transparent" data-tip="' + esc(tip) + '"/>' +
        '<text x="' + (L + i * sp + sp / 2) + '" y="' + (H - 6) + '" text-anchor="middle" class="ax">' + MON_K[i].slice(0, 1) + '</text>';
    });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="diagramm" role="img" aria-label="Stunden pro Monat ' + jahr + '">' + g + '</svg>';
  }
  // Kumulierte Stunden übers Jahr
  function diagrammVerlauf(d, jahr, leute) {
    const W = 340, H = 180, L = 34, T = 12, B = 22, R2 = 46;
    const bisMonat = jahr === heute().slice(0, 4) ? +heute().slice(5, 7) : 12;
    const linien = leute.map((n) => { let s2 = 0; return { n: n, p: MON_K.slice(0, bisMonat).map((_, i) => { d.reihen.forEach((r) => { if (r.j === jahr && r.m === i + 1 && r.nid === n.ID) s2 += r.h; }); return s2; }) }; });
    const skala = schoeneSkala(Math.max.apply(null, linien.map((l) => l.p[l.p.length - 1] || 0)));
    const sp = (W - L - R2) / 11;
    const X = (i) => L + i * sp, Y = (v) => T + (H - T - B) * (1 - v / skala.max);
    let g = achse(W - R2, H, L, T, B, skala, 'h');
    MON_K.forEach((m, i) => { if (i % 2 === 0) g += '<text x="' + X(i) + '" y="' + (H - 6) + '" text-anchor="middle" class="ax">' + m + '</text>'; });
    const labels = [];
    linien.forEach((l) => {
      g += '<polyline fill="none" stroke="' + d.farbe[l.n.ID] + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" points="' + l.p.map((v, i) => X(i) + ',' + Y(v)).join(' ') + '"/>';
      const li = l.p.length - 1;
      g += '<circle cx="' + X(li) + '" cy="' + Y(l.p[li]) + '" r="4" fill="' + d.farbe[l.n.ID] + '" stroke="#fff" stroke-width="2"/>';
      labels.push({ y: Y(l.p[li]), x: X(li), t: l.n.Name.split(' ')[0] + ' ' + zahlText(l.p[li]) });
    });
    labels.sort((a, b) => a.y - b.y);
    for (let i = 1; i < labels.length; i++) if (labels[i].y - labels[i - 1].y < 13) labels[i].y = labels[i - 1].y + 13;
    labels.forEach((lb) => { g += '<text x="' + (lb.x + 7) + '" y="' + (lb.y + 4) + '" class="wert">' + esc(lb.t) + '</text>'; });
    MON_K.slice(0, bisMonat).forEach((m, i) => {
      g += '<rect x="' + (X(i) - sp / 2) + '" y="' + T + '" width="' + sp + '" height="' + (H - T - B) + '" fill="transparent" data-tip="' + esc('bis Ende ' + m + ': ' + linien.map((l) => l.n.Name + ' ' + zahlText(l.p[i]) + ' h').join(', ')) + '"/>';
    });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="diagramm" role="img" aria-label="Stunden aufsummiert ' + jahr + '">' + g + '</svg>';
  }
  // Ring: Anteil je Person
  function diagrammAnteil(d, summen, leute) {
    const ges = leute.reduce((a, n) => a + (summen[n.ID] || 0), 0);
    if (!ges) return '';
    const R1 = 62, R0 = 40, C = 75;
    let w = -Math.PI / 2, g = '';
    leute.forEach((n) => {
      const v = summen[n.ID] || 0; if (!v) return;
      const a = (v / ges) * Math.PI * 2, gross = a > Math.PI ? 1 : 0;
      const p = (r, ww) => (C + r * Math.cos(ww)).toFixed(2) + ',' + (C + r * Math.sin(ww)).toFixed(2);
      const e = w + a - (leute.length > 1 ? 0.03 : 0);
      g += v === ges ? '<circle cx="' + C + '" cy="' + C + '" r="' + ((R1 + R0) / 2) + '" fill="none" stroke="' + d.farbe[n.ID] + '" stroke-width="' + (R1 - R0) + '" data-tip="' + esc(n.Name + ': 100 %') + '"/>'
        : '<path d="M' + p(R1, w) + ' A' + R1 + ',' + R1 + ' 0 ' + gross + ' 1 ' + p(R1, e) + ' L' + p(R0, e) + ' A' + R0 + ',' + R0 + ' 0 ' + gross + ' 0 ' + p(R0, w) + 'Z" fill="' + d.farbe[n.ID] + '" data-tip="' + esc(n.Name + ': ' + zahlText(v) + ' h (' + Math.round(v / ges * 100) + ' %)') + '"/>';
      w += a;
    });
    g += '<text x="' + C + '" y="' + (C - 2) + '" text-anchor="middle" class="ring-zahl">' + zahlText(ges) + '</text><text x="' + C + '" y="' + (C + 14) + '" text-anchor="middle" class="ax">Stunden</text>';
    return '<div class="ring-zeile"><svg viewBox="0 0 150 150" class="ring" role="img" aria-label="Anteil je Person">' + g + '</svg><div class="ring-legende">' +
      leute.map((n) => '<div><i style="background:' + d.farbe[n.ID] + '"></i><span class="wachsen">' + esc(n.Name) + '</span><b>' + Math.round((summen[n.ID] || 0) / ges * 100) + ' %</b></div>').join('') + '</div></div>';
  }
  // Jahre im Vergleich (gruppierte Balken)
  function diagrammJahre(d, leute) {
    const W = 340, H = 170, L = 34, T = 10, B = 22;
    const jahre = d.jahre.slice(-5);
    const wert = (j, nid) => d.reihen.filter((r) => r.j === j && r.nid === nid).reduce((a, r) => a + r.h, 0);
    const skala = schoeneSkala(Math.max.apply(null, jahre.map((j) => Math.max.apply(null, leute.map((n) => wert(j, n.ID))))));
    const sp = (W - L) / jahre.length, bw = Math.min(22, (sp - 14) / leute.length - 2);
    let g = achse(W, H, L, T, B, skala, 'h');
    jahre.forEach((j, i) => {
      const breite = leute.length * (bw + 2) - 2, x0 = L + i * sp + (sp - breite) / 2;
      leute.forEach((n, k) => {
        const v = wert(j, n.ID); if (!v) return;
        const h = (H - T - B) * v / skala.max, x = x0 + k * (bw + 2);
        g += '<path d="' + rundOben(x, H - B - h, bw, h, 4) + '" fill="' + d.farbe[n.ID] + '" data-tip="' + esc(n.Name + ' ' + j + ': ' + zahlText(v) + ' h') + '"/>';
      });
      g += '<text x="' + (L + i * sp + sp / 2) + '" y="' + (H - 6) + '" text-anchor="middle" class="ax">' + j + '</text>';
    });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="diagramm" role="img" aria-label="Stunden je Jahr und Person">' + g + '</svg>';
  }
  function seiteStatistik() {
    const d = statDaten();
    let h = kopf('Statistik', 'Zusatz-Tätigkeiten', { zurueck: '#/stunden', hilfe: 'statistik' }) + '<main class="inhalt">';
    if (!d.reihen.length) return h + (S.statArt ? '<div class="wahlzeile">' + wahl('stat-art', 'Art', [['', 'Zusatz-Tätigkeiten und Übungen'], ['zusatz', 'Nur Zusatz-Tätigkeiten'], ['uebung', 'Nur Übungen']], S.statArt) + '</div>' : '') + '<div class="leer">Noch keine Stunden erfasst.</div></main>' + leiste('stunden');
    if (!S.statJahr || d.jahre.indexOf(S.statJahr) < 0) S.statJahr = d.jahre.indexOf(heute().slice(0, 4)) >= 0 ? heute().slice(0, 4) : d.jahre[d.jahre.length - 1];
    const jahr = S.statJahr, wer = S.statPerson || '';
    const leute = wer ? d.leute.filter((n) => n.ID === wer) : d.leute;
    const imJahr = d.reihen.filter((r) => r.j === jahr && (!wer || r.nid === wer));
    const summe = imJahr.reduce((a, r) => a + r.h, 0);
    const monate = jahr === heute().slice(0, 4) ? +heute().slice(5, 7) : 12;
    const anzT = new Set(imJahr.map((r) => r.tid)).size;
    const gem = imJahr.filter((r) => r.gemeinsam).reduce((a, r) => a + r.h, 0);
    const vorj = d.reihen.filter((r) => r.j === String(+jahr - 1) && (!wer || r.nid === wer) && (jahr !== heute().slice(0, 4) || r.m <= monate)).reduce((a, r) => a + r.h, 0);
    h += '<div class="wahlzeile">' + wahl('stat-jahr', 'Jahr', d.jahre.slice().reverse().map((j) => [j, j]), jahr) + wahl('stat-person', 'Person', [['', 'Alle Personen']].concat(d.leute.map((n) => [n.ID, n.Name])), wer) + '</div>' +
      '<div class="wahlzeile">' + wahl('stat-art', 'Art', [['', 'Zusatz-Tätigkeiten und Übungen'], ['zusatz', 'Nur Zusatz-Tätigkeiten'], ['uebung', 'Nur Übungen']], S.statArt || '') + '</div>';
    h += '<div class="kennzahlen"><div><b>' + zahlText(summe) + '</b><span>Stunden ' + jahr + '</span>' + (vorj ? '<em class="' + (summe >= vorj ? 't-ok' : 't-miss') + '">' + (summe >= vorj ? '▲' : '▼') + ' ' + Math.abs(Math.round((summe - vorj) / vorj * 100)) + ' % zum Vorjahr' + (jahr === heute().slice(0, 4) ? ' (gleicher Zeitraum)' : '') + '</em>' : '') + '</div>' +
      '<div><b>' + zahlText(summe / monate) + '</b><span>Ø pro Monat</span></div><div><b>' + anzT + '</b><span>Tätigkeiten</span></div><div><b>' + (summe ? Math.round(gem / summe * 100) : 0) + ' %</b><span>gemeinsam</span></div></div>';
    h += '<div class="abschnitt">Stunden pro Monat</div><div class="karte">' + (leute.length > 1 ? legende(leute, d.farbe) : '') + diagrammMonate(d, jahr, leute) + '<div class="klein">Balken antippen für Details.</div></div>';
    h += '<div class="abschnitt">Verlauf ' + jahr + ' (aufsummiert)</div><div class="karte">' + (leute.length > 1 ? legende(leute, d.farbe) : '') + diagrammVerlauf(d, jahr, leute) + '</div>';
    if (!wer && d.leute.length > 1) {
      const summen = {}; d.leute.forEach((n) => { summen[n.ID] = imJahr.filter((r) => r.nid === n.ID).reduce((a, r) => a + r.h, 0); });
      h += '<div class="abschnitt">Anteil je Person ' + jahr + '</div><div class="karte">' + diagrammAnteil(d, summen, d.leute) + '</div>';
    }
    if (d.jahre.length > 1) h += '<div class="abschnitt">Jahre im Vergleich</div><div class="karte">' + (leute.length > 1 ? legende(leute, d.farbe) : '') + diagrammJahre(d, leute) + '</div>';
    // Häufigste Tätigkeiten
    const proWas = {};
    const gesehen = {};
    imJahr.forEach((r) => { const k = r.was || 'ohne Beschreibung'; if (!gesehen[r.tid + '|' + k]) { gesehen[r.tid + '|' + k] = 1; } proWas[k] = (proWas[k] || 0) + r.h; });
    const top = Object.keys(proWas).map((k) => [k, proWas[k]]).sort((a, b) => b[1] - a[1]).slice(0, 6);
    if (top.length) {
      const max = top[0][1];
      h += '<div class="abschnitt">Wofür die meiste Zeit ' + jahr + '</div><div class="karte hbalken">' + top.map((t) =>
        '<div data-tip="' + esc(t[0] + ': ' + zahlText(t[1]) + ' h') + '"><span class="hb-text">' + esc(t[0]) + '</span><span class="hb-spur"><i style="width:' + Math.max(3, t[1] / max * 100) + '%"></i></span><b>' + zahlText(t[1]) + ' h</b></div>').join('') +
        '<div class="klein">Gemeinsame Tätigkeiten zählen für jede beteiligte Person.</div></div>';
    }
    // Tabelle
    h += '<details class="aufklapp"><summary class="abschnitt">Als Tabelle</summary><div class="anwtab-wrap"><table class="anwtab"><thead><tr><th>Monat</th>' + leute.map((n) => '<th>' + esc(n.Name) + '</th>').join('') + (leute.length > 1 ? '<th>Summe</th>' : '') + '</tr></thead><tbody>' +
      MON_K.map((m, i) => {
        const z = leute.map((n) => d.reihen.filter((r) => r.j === jahr && r.m === i + 1 && r.nid === n.ID).reduce((a, r) => a + r.h, 0));
        return '<tr><th>' + m + '</th>' + z.map((v) => '<td>' + (v ? zahlText(v) : '·') + '</td>').join('') + (leute.length > 1 ? '<td><b>' + zahlText(z.reduce((a, b) => a + b, 0)) + '</b></td>' : '') + '</tr>';
      }).join('') + '<tr class="summe"><th>Jahr</th>' + leute.map((n) => '<td>' + zahlText(d.reihen.filter((r) => r.j === jahr && r.nid === n.ID).reduce((a, r) => a + r.h, 0)) + '</td>').join('') + (leute.length > 1 ? '<td>' + zahlText(summe) + '</td>' : '') + '</tr></tbody></table></div></details>';
    h += '<button class="knopf breit" data-act="stat-csv">Stunden ' + esc(jahr) + ' als Excel-Datei (CSV)</button>';
    return h + '</main>' + leiste('stunden');
  }
  // Tooltip für Diagramme: antippen oder mit der Maus darüberfahren
  function tipZeigen(el, x, y) {
    let t = document.getElementById('diagramm-tip');
    if (!t) { t = document.createElement('div'); t.id = 'diagramm-tip'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = el.getAttribute('data-tip');
    t.style.display = 'block';
    const b = t.getBoundingClientRect();
    t.style.left = Math.max(8, Math.min(window.innerWidth - b.width - 8, x - b.width / 2)) + 'px';
    t.style.top = Math.max(8, y - b.height - 14) + 'px';
    document.querySelectorAll('.tip-an').forEach((e) => e.classList.remove('tip-an'));
    el.classList.add('tip-an');
  }
  function tipWeg() { const t = document.getElementById('diagramm-tip'); if (t) t.style.display = 'none'; document.querySelectorAll('.tip-an').forEach((e) => e.classList.remove('tip-an')); }

  // ── Bericht für Ortsstellenleitung ─────────────────────────
  function berichtDaten(jahr) {
    const imJahr = (d) => String(d || '').slice(0, 4) === jahr;
    const P = D().Personen.filter((p) => !istTest(p)); // Testeinträge zählen nicht
    const zut = D().Zuteilungen.filter((z) => termin(z.Termin_ID) && imJahr(termin(z.Termin_ID).Beginn) && !istTest(person(z.Person_ID)));
    const art = (z) => termin(z.Termin_ID).Art;
    const ab = D().Uebungsabende.filter((a) => imJahr(a.Datum) && a.Datum <= heute());
    const anw = D().Anwesenheiten.filter((w) => ab.some((a) => a.ID === w.Abend_ID) && !istTest(person(w.Person_ID)));
    const gruende = {};
    P.filter((p) => p.Status === 'Ausgeschieden' && imJahr(p.Ende_am)).forEach((p) => { const g = p.Ende_Grund || 'ohne Angabe'; gruende[g] = (gruende[g] || 0) + 1; });
    const team = D().Nutzer.map((n) => {
      const z = D().Taetigkeit_Personen.filter((x) => x.Nutzer_ID === n.ID && S.idx.taet[x.Taetigkeit_ID] && imJahr(S.idx.taet[x.Taetigkeit_ID].Datum)).reduce((s2, x) => s2 + zahl(S.idx.taet[x.Taetigkeit_ID].Stunden), 0);
      const u = ab.filter((a) => teamVon(a).indexOf(n.ID) >= 0);
      return { name: n.Name, zusatz: z, uebAnz: u.length, uebH: u.reduce((s2, a) => s2 + uebungDauer(a), 0) };
    }).filter((x) => x.zusatz || x.uebAnz);
    return {
      aktivAusb: P.filter((p) => p.Status === 'In Ausbildung').length, aktivInt: P.filter((p) => p.Status === 'Interessent').length,
      begonnen: P.filter((p) => imJahr(p.Community_Eintritt)).length,
      abgeschlossen: P.filter((p) => p.Status === 'Abgeschlossen' && imJahr(p.Ende_am)).length,
      ausgeschieden: P.filter((p) => p.Status === 'Ausgeschieden' && imJahr(p.Ende_am)).length, gruende: gruende,
      kurse: ['Block 1', 'Block 2', 'Übungstag'].map((a) => [a, zut.filter((z) => art(z) === a && ['teilgenommen', 'bestanden'].indexOf(z.Ergebnis) >= 0).length]),
      pruefBest: zut.filter((z) => art(z) === 'Prüfung' && z.Ergebnis === 'bestanden').length,
      pruefNicht: zut.filter((z) => art(z) === 'Prüfung' && z.Ergebnis === 'nicht bestanden').length,
      uebungen: ab.length, tnSchnitt: ab.length ? anw.length / ab.length : 0,
      ueberfaellig: aufgabenAktuell().filter((x) => x.st === 'miss').length,
      team: team,
    };
  }
  function berichtHtml(jahr, b) {
    const zeile = (k, v) => '<tr><td>' + esc(k) + '</td><td><b>' + esc(v) + '</b></td></tr>';
    const teamSumme = b.team.reduce((s2, x) => s2 + x.zusatz + x.uebH, 0);
    return '<h2>Volontäre</h2><table class="kz">' + zeile('Derzeit in Ausbildung', b.aktivAusb) + zeile('Derzeit Interessenten', b.aktivInt) + zeile('Begonnen ' + jahr + ' (Eintritt in die Community)', b.begonnen) +
      zeile('Abgeschlossen ' + jahr, b.abgeschlossen) + zeile('Ausgeschieden ' + jahr, b.ausgeschieden + (b.ausgeschieden ? ' (' + Object.keys(b.gruende).map((g) => g + ' ' + b.gruende[g]).join(', ') + ')' : '')) +
      zeile('Derzeit überfällige Punkte', b.ueberfaellig) + '</table>' +
      '<h2>Kurse und Prüfung ' + jahr + '</h2><table class="kz">' + b.kurse.map((k) => zeile(k[0] + ' absolviert', k[1])).join('') + zeile('Prüfung bestanden', b.pruefBest) + zeile('Prüfung nicht bestanden', b.pruefNicht) + '</table>' +
      '<h2>Übungen ' + jahr + '</h2><table class="kz">' + zeile('Übungen', b.uebungen) + zeile('Ø Teilnehmende pro Übung', zahlText(b.tnSchnitt)) + '</table>' +
      '<h2>Stunden des Teams ' + jahr + '</h2>' + (b.team.length ? '<table class="liste"><tr><th>Name</th><th class="r">Übungen</th><th class="r">h Übungen</th><th class="r">h Zusatz</th><th class="r">h Gesamt</th></tr>' +
        b.team.map((x) => '<tr><td>' + esc(x.name) + '</td><td class="r">' + x.uebAnz + '</td><td class="r">' + zahlText(x.uebH) + '</td><td class="r">' + zahlText(x.zusatz) + '</td><td class="r"><b>' + zahlText(x.uebH + x.zusatz) + '</b></td></tr>').join('') +
        '<tr><td><b>Summe</b></td><td></td><td></td><td></td><td class="r"><b>' + zahlText(teamSumme) + '</b></td></tr></table>' : '<p>Keine Stunden erfasst.</p>');
  }
  function seiteBericht() {
    if (!darfBericht()) return kopf('Bericht', '', { zurueck: '#/mehr/auswertungen' }) + '<main class="inhalt"><div class="leer">Berichte sind für deine Rolle nicht freigegeben.</div></main>' + leiste('mehr');
    const jahre = Array.from(new Set([heute().slice(0, 4)].concat(D().Uebungsabende.map((a) => String(a.Datum).slice(0, 4)), D().Personen.map((p) => String(p.Community_Eintritt || '').slice(0, 4))).filter((j) => /^\d{4}$/.test(j)))).sort().reverse();
    const jahr = S.berichtJahr && jahre.indexOf(S.berichtJahr) >= 0 ? S.berichtJahr : heute().slice(0, 4);
    const b = berichtDaten(jahr);
    const kz = (wert, text) => '<div><b>' + esc(String(wert)) + '</b><span>' + esc(text) + '</span></div>';
    let h = kopf('Bericht', 'Jahresübersicht der Ortsstelle', { zurueck: '#/mehr/auswertungen', hilfe: 'bericht' }) + '<main class="inhalt">' +
      '<div class="wahlzeile">' + wahl('bericht-jahr', 'Jahr', jahre.map((j) => [j, j]), jahr) + '</div>' +
      '<div class="kennzahlen">' + kz(b.aktivAusb, 'in Ausbildung') + kz(b.abgeschlossen, 'abgeschlossen ' + jahr) + kz(b.uebungen, 'Übungen ' + jahr) + kz(zahlText(b.team.reduce((s2, x) => s2 + x.zusatz + x.uebH, 0)) + ' h', 'Stunden des Teams') + '</div>' +
      '<div class="karte bericht">' + berichtHtml(jahr, b) + '</div>' +
      '<button class="knopf haupt breit" data-act="bericht-pdf" data-jahr="' + jahr + '">Als PDF teilen</button>' +
      '<div class="klein">Stand ' + esc(lang(heute())) + '. Gezählt wird, was in der App eingetragen ist; Stunden aus Übungen für alle, die im Team der Übung stehen.</div>';
    return h + '</main>' + leiste('mehr');
  }

  // ── Versionen ──────────────────────────────────────────────
  function seiteVersionen() {
    return kopf('Versionen', 'Was sich geändert hat', { zurueck: '#/mehr/hilfe', hilfe: 'mehr' }) + '<main class="inhalt">' + VERSIONEN.map((v, i) =>
      '<div class="karte' + (i === 0 ? ' gruen' : '') + '"><div class="zeile"><span class="gross wachsen">Version ' + v.v + '</span>' + (i === 0 ? pill('ok', 'installiert') : '') + '<span class="klein">' + lang(v.datum) + '</span></div>' +
      '<ul class="versionen">' + v.punkte.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul></div>').join('') + '</main>' + leiste('mehr');
  }

  // ── Anleitungen & Dokumente (aus dem Drive-Ordner „Dokumente“) ──
  function dokuName(n) { return String(n).replace(/\.pdf$/i, '').replace(/_\d{8}$/, '').replace(/_+/g, ' ').replace(/Pr fung/, 'Prüfung').replace(/Kurs-Prüfung/, 'Kurs- & Prüfung').trim(); }
  function groesseText(b) { return b > 1048576 ? zahlText(b / 1048576) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; }
  // Seit 0.20.0: Gruppen = Ordner im Drive-Ordner „Dokumente“, Untergruppen = Ordner darin (kommen fertig von der Schnittstelle)
  const DOKU_LS = 'volo.doku.liste3';
  function dokuLokal() { const v = lade(DOKU_LS, null); return v && Array.isArray(v.dokumente) && Array.isArray(v.kategorien) ? v : null; }
  function dokuStart() { const v = dokuLokal(); S.doku = { daten: v, liste: v ? v.dokumente : null }; }
  async function dokuListeLaden(frisch) {
    if (!S.doku) dokuStart();
    if (!navigator.onLine) return;
    S.doku.laedt = true;
    try {
      const r = await api({ action: 'dokumente_liste', key: S.auth.key, frisch: !!frisch });
      if (!r.ok) throw new Error(r.fehler);
      if (!Array.isArray(r.kategorien)) throw new Error('Die Schnittstelle ist noch nicht auf Version 0.13.0. Bitte neu bereitstellen.');
      S.doku.daten = { kategorien: r.kategorien, dokumente: r.dokumente }; S.doku.liste = r.dokumente; S.doku.fehler = ''; speichere(DOKU_LS, S.doku.daten);
    } catch (e) { S.doku.fehler = e.message || String(e); }
    S.doku.laedt = false;
    if (route()[0] === 'dokumente' && !S.modal) render();
  }
  async function dokuDatei(d) {
    const schl = new URL('__doku/' + d.id + '/' + encodeURIComponent(d.geaendert), document.baseURI).href;
    let cache = null;
    try { cache = await caches.open('volo-doku'); const r = await cache.match(schl); if (r) return new File([await r.blob()], d.name, { type: d.typ || 'application/pdf' }); } catch (e) { /* ohne Zwischenspeicher */ }
    if (!navigator.onLine) throw new Error('Dieses Dokument war noch nie geöffnet und braucht einmal Internet.');
    const r = await api({ action: 'dokument', key: S.auth.key, id: d.id });
    if (!r.ok) throw new Error(r.fehler);
    const bin = atob(r.base64); const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const blob = new Blob([bytes], { type: r.typ || 'application/pdf' });
    try { if (cache) { const alt = await cache.keys(); await Promise.all(alt.filter((k) => k.url.indexOf('__doku/' + d.id + '/') >= 0).map((k) => cache.delete(k))); await cache.put(schl, new Response(blob)); } } catch (e) { /* egal */ }
    return new File([blob], r.name || d.name, { type: blob.type });
  }
  function seiteDokumente() {
    if (!S.doku) { dokuStart(); dokuListeLaden(); }
    const D2 = S.doku;
    let h = kopf('Dokumente', 'Mehr', { zurueck: '#/mehr', hilfe: 'dokumente' }) + '<main class="inhalt">';
    h += '<div class="klein">Antippen zum Ansehen, Pfeil rechts zum Senden (z. B. WhatsApp, E-Mail). Einmal geöffnet, geht es auch ohne Internet.</div>';
    if (D2.fehler) h += '<div class="hinweis-box">Liste konnte nicht geladen werden: ' + esc(D2.fehler) + '</div>';
    if (!D2.daten) h += '<div class="leer">' + (D2.laedt || navigator.onLine ? 'Wird geladen …' : 'Für die erste Anzeige braucht es Internet.') + '</div>';
    else {
      // Baum aus den Ordnern: Untergruppen stecken in ihrer Gruppe, Zahl = alle PDFs darin (auch in Untergruppen); leere Ordner nicht
      const kinder = {}, inOrdner = {};
      D2.daten.kategorien.forEach((k) => { (kinder[k.eltern || ''] = kinder[k.eltern || ''] || []).push(k); });
      D2.daten.dokumente.forEach((d) => { (inOrdner[d.kat] = inOrdner[d.kat] || []).push(d); });
      const anzahl = (k) => (inOrdner[k.id] || []).length + (kinder[k.id] || []).reduce((s, u) => s + anzahl(u), 0);
      const zeile = (d) => '<div class="doku-zeile"><button class="text-knopf doku-oeffnen" data-act="doku-ansehen" data-id="' + esc(d.id) + '"><span class="doku-icon klein-icon" aria-hidden="true">PDF</span>' +
        '<span class="wachsen"><span class="doku-name">' + esc(dokuName(d.name)) + '</span><span class="klein">' + esc(zeitstempel(d.geaendert).slice(0, 10)) + ' · ' + groesseText(d.groesse) + '</span></span></button>' +
        '<button class="doku-senden" data-act="doku-senden" data-id="' + esc(d.id) + '" aria-label="' + esc(dokuName(d.name)) + ' senden">' + ICON.teilen + '</button></div>';
      const gruppe = (k, tiefe) => {
        const n = anzahl(k);
        if (!n) return '';
        const key = 'volo.doku.auf.' + k.id;
        return '<details class="anl doku-gruppe' + (tiefe ? ' doku-unter' : '') + '" data-merk="' + esc(key) + '"' + (lade(key, !tiefe && /^allgemein$/i.test(k.name)) ? ' open' : '') + '><summary>' + esc(k.name) + '<span class="klein doku-zahl">' + n + '</span></summary>' +
          (inOrdner[k.id] || []).map(zeile).join('') + (kinder[k.id] || []).map((u) => gruppe(u, tiefe + 1)).join('') + '</details>';
      };
      const alle = (kinder[''] || []).map((k) => gruppe(k, 0)).join('');
      h += alle || '<div class="leer">Noch keine Dokumente.' + (istAdmin() ? ' Lege in Google Drive unter „Dokumente“ einen Ordner an und lade eine PDF hinein.' : '') + '</div>';
    }
    if (istAdmin()) h += '<div class="info-box"><b>Dokumente austauschen (nur für Admin sichtbar):</b> In Google Drive im Ordner „RK-SBG_Volo-App“ → „Dokumente“ die PDF in einen Ordner legen. Jeder Ordner ist hier eine Gruppe, Ordner darin sind Untergruppen – ein neuer Ordner erscheint nach „Liste aktualisieren“. Reihenfolge: alphabetisch, oder mit Nummer vorne („1 Vorlagen“), die Nummer blendet die App aus. Nur PDFs werden gezeigt, leere Ordner erst mit einer PDF.</div>';
    if (D2.daten && navigator.onLine) h += '<button class="dezent" data-act="doku-neu">Liste aktualisieren</button>';
    return h + '</main>' + leiste('mehr');
  }

  // ── PDF in der App anzeigen (PDF.js, wird erst bei Bedarf geladen) ──
  let pdfjs = null;
  async function pdfjsLaden() {
    if (pdfjs) return pdfjs;
    const basis = new URL('pdfjs/', document.baseURI).href;
    pdfjs = await import(basis + 'pdf.min.mjs');
    pdfjs.GlobalWorkerOptions.workerSrc = basis + 'pdf.worker.min.mjs';
    return pdfjs;
  }
  async function dokuAnsehen(d) {
    const v = document.createElement('div');
    v.className = 'pdf-ansicht'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-label', dokuName(d.name));
    v.innerHTML = '<div class="pdf-kopf"><button class="knopf-rund" data-pdf="zu" aria-label="Schließen">✕</button><div class="wachsen pdf-titel">' + esc(dokuName(d.name)) + '<span class="pdf-seite"></span></div>' +
      '<button class="knopf-rund" data-pdf="klein" aria-label="Verkleinern">−</button><button class="knopf-rund" data-pdf="gross" aria-label="Vergrößern">+</button></div>' +
      '<div class="pdf-seiten"><div class="leer" style="color:#ddd">Wird geladen …</div></div>' +
      '<div class="pdf-fuss"><button class="knopf klein-k" data-pdf="extern">Im PDF-Reader öffnen</button><button class="knopf haupt klein-k" data-pdf="senden">Senden</button></div>';
    document.body.appendChild(v);
    scrollSperre(true);
    let datei = null, doc = null, zoom = 1, beob = null;
    const seitenEl = v.querySelector('.pdf-seiten');
    let aufgabe = null;
    const schliessen = () => { if (beob) beob.disconnect(); try { if (aufgabe) aufgabe.destroy(); } catch (x) { /* egal */ } v.remove(); if (!S.modal) scrollSperre(false); window.removeEventListener('popstate', zuruecktaste); };
    const zuruecktaste = () => schliessen();
    const extern = () => { const u = URL.createObjectURL(datei); const w = window.open(u, '_blank'); if (!w) { const l = document.createElement('a'); l.href = u; l.download = datei.name; document.body.appendChild(l); l.click(); l.remove(); } setTimeout(() => URL.revokeObjectURL(u), 120000); };
    async function zeichnen() {
      if (beob) beob.disconnect();
      seitenEl.innerHTML = '';
      const breite = Math.min(seitenEl.clientWidth - 16, 900) * zoom;
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      beob = new IntersectionObserver((eintraege) => eintraege.forEach(async (e) => {
        if (!e.isIntersecting || e.target.dataset.fertig) return;
        e.target.dataset.fertig = '1';
        const seite = await doc.getPage(+e.target.dataset.nr);
        const vp0 = seite.getViewport({ scale: 1 });
        const vp = seite.getViewport({ scale: breite / vp0.width * dpr });
        const c = e.target.querySelector('canvas');
        c.width = vp.width; c.height = vp.height;
        await seite.render({ canvasContext: c.getContext('2d'), viewport: vp, canvas: c }).promise;
        e.target.classList.add('geladen');
      }), { root: seitenEl, rootMargin: '600px 0px' });
      for (let i = 1; i <= doc.numPages; i++) {
        const seite = await doc.getPage(i);
        const vp0 = seite.getViewport({ scale: 1 });
        const box = document.createElement('div');
        box.className = 'pdf-blatt'; box.dataset.nr = i;
        box.style.width = breite + 'px'; box.style.height = (breite * vp0.height / vp0.width) + 'px';
        box.innerHTML = '<canvas aria-label="Seite ' + i + '"></canvas>';
        seitenEl.appendChild(box);
        beob.observe(box);
      }
    }
    seitenEl.addEventListener('scroll', () => {
      if (!doc) return;
      const b = Array.from(seitenEl.children); const mitte = seitenEl.scrollTop + seitenEl.clientHeight / 3;
      const aktiv = b.findIndex((x) => x.offsetTop + x.offsetHeight > mitte);
      v.querySelector('.pdf-seite').textContent = ' · Seite ' + (aktiv + 1) + ' von ' + doc.numPages;
    }, { passive: true });
    v.addEventListener('click', async (e) => {
      const k = e.target.closest('[data-pdf]'); if (!k) return;
      const a = k.dataset.pdf;
      if (a === 'zu') { history.back(); return; }
      if (!datei) return;
      if (a === 'extern') extern();
      if (a === 'senden') { if (navigator.canShare && navigator.canShare({ files: [datei] })) { try { await navigator.share({ files: [datei], title: dokuName(d.name) }); } catch (x) { /* abgebrochen */ } } else extern(); }
      if ((a === 'gross' && zoom < 3) || (a === 'klein' && zoom > 1)) { const rel = seitenEl.scrollTop / Math.max(1, seitenEl.scrollHeight); zoom = a === 'gross' ? zoom + 0.5 : zoom - 0.5; await zeichnen(); seitenEl.scrollTop = rel * seitenEl.scrollHeight; }
    });
    // Zurück-Taste des Handys schließt die Ansicht
    history.pushState({ pdf: 1 }, '', location.href);
    window.addEventListener('popstate', zuruecktaste);
    try {
      datei = await dokuDatei(d);
      try {
        const lib = await pdfjsLaden();
        aufgabe = lib.getDocument({ data: new Uint8Array(await datei.arrayBuffer()) });
        doc = await aufgabe.promise;
        await zeichnen();
        v.querySelector('.pdf-seite').textContent = ' · ' + doc.numPages + ' Seiten';
      } catch (x) {
        seitenEl.innerHTML = '<div class="leer" style="color:#ddd">Die Anzeige in der App ist auf diesem Gerät nicht möglich. Mit „Im PDF-Reader öffnen“ geht es mit dem Programm des Handys.</div>';
      }
    } catch (e) {
      seitenEl.innerHTML = '<div class="leer" style="color:#ddd">' + esc(e.message || String(e)) + '</div>';
    }
  }

  // ── Anleitung der App ──────────────────────────────────────
  const ANLEITUNG = [
    ['Erste Schritte', [
      ['Anmelden', 'Du bekommst vom Admin einen Einladungslink (48 Stunden gültig, nur einmal verwendbar). Link am Handy öffnen, eine 4-stellige PIN zweimal eingeben – fertig. Ab dann öffnest du die App mit dieser PIN. Nach 10 Minuten im Hintergrund fragt sie wieder danach.'],
      ['Installieren', 'Android (Chrome): Menü ⋮ → „App installieren“. iPhone (Safari): Teilen → „Zum Home-Bildschirm“. Danach liegt die App wie jede andere am Startbildschirm. Am iPhone gehen Benachrichtigungen nur so.'],
      ['Aufbau', 'Unten wechselst du zwischen Aktuell, Volontäre, Übung, Stunden, Aufgaben und Mehr (Einstellungen, Auswertungen, Vorlagen, Hilfe). Oben rechts öffnet „?“ die Hilfe zur jeweiligen Seite, das kleine „i“ erklärt einzelne Bereiche.'],
      ['Suche', 'Die Lupe oben (auf den Hauptseiten) sucht in Volontären (auch Historie), Übungen, Aufgaben, Tätigkeiten und Terminen. Telefonnummern findest du schon mit 3 Ziffern.'],
      ['Nur ansehen', 'Hospitant und Ortsstellenleitung sehen oben den Hinweis „Nur ansehen“. Ändern ist für diese Rollen nicht möglich.'],
      ['Ohne Internet', 'Alles, was du einträgst, wird sofort am Handy gespeichert. Der Punkt oben zeigt den Stand: grün = aktuell, gelb = Änderungen warten, grau = offline. Sobald Netz da ist, wird automatisch abgeglichen. Antippen gleicht sofort ab.'],
      ['Mehrere gleichzeitig', 'Ihr könnt zu zweit oder zu dritt gleichzeitig eintragen, auch mehrere Dinge schnell hintereinander. Die App gleicht etwa alle 30 Sekunden ab, während einer laufenden Übung alle 15 Sekunden – dann siehst du, was die anderen eingetragen haben. Ändern zwei Personen dieselbe Zeile, bleiben beide Änderungen. Nur wenn jemand genau dasselbe Feld inzwischen geändert hat, bleibt der neuere Wert; deine Änderung steht dann im Verlauf als „nicht übernommen“.']]],
    ['Aktuell', [
      ['Neu aus dem Erstgespräch', 'Kommt eine neue Person über die FWKO (vom Tablet oder in der FWKO von Hand angelegt), steht sie 24 Stunden lang unter „Aktuell“. Mit „Gesehen ✓“ verschwindet der Hinweis für dich sofort – die anderen sehen ihn weiter, bis sie selbst tippen. Das merkt sich das Handy: Auf einem zweiten Handy tippst du es dort nochmal. Die Person bleibt natürlich unter „Volontäre“.'],
      ['Was ansteht', 'Oben steht die heutige Übung mit „Starten“ und „QR-Code“, am Vortag einer Übung zusätzlich die Karte „Morgen“ mit „Erinnerung schicken“. Nach dem Verschicken wird sie grün („Erinnerung verschickt“, wer und wann) und bleibt bis Mitternacht stehen. Darunter alle Fristen der Volontäre – sortiert nach interner Dringlichkeit: DSGVO/KI vor Kursen und Prüfung vor Uniform.'],
      ['Wartende Änderungen', 'Den Punkt oben antippen: Dort steht, wie viele Änderungen noch am Handy warten und wofür. „Jetzt abgleichen“ sendet sofort.'],
      ['Zähler und Filter', '„überfällig · diese Woche · später“ antippen zeigt nur diese Punkte. Mit den Auswahllisten zeigst du nur einen Bereich oder sortierst nach Datum oder Person.'],
      ['Direkt erledigen', 'Jede Karte hat passende Knöpfe: „WhatsApp“ öffnet eine fertige Erinnerung, „Erledigt ✓“ hakt ab, „Angemeldet ✓“ vermerkt die Kursanmeldung, „Termin zuweisen“ wählt aus dem Katalog.'],
      ['Demnächst', 'Kommende Übungen, Kursbeginne, Abwesenheiten und wer länger nicht da war. Lässt sich zuklappen.']]],
    ['Volontäre', [
      ['Nach Kurs-Terminen', 'Volontäre → Sortieren → „Nach Kurs-Terminen“ (ganz oben): zeigt je kommendem Kurs, Übungstag und Prüfung, wer zugeteilt und wer schon angemeldet ist (grün ✓ angemeldet, gelb nicht angemeldet). Der nächste Termin ist gelb hervorgehoben, darunter „Ohne Termin“. Jeder Termin lässt sich auf- und zuklappen, rechts steht die Anzahl. Die Auswahl bleibt gespeichert.'],
      ['Aus dem Erstgespräch', 'Wer beim Erstgespräch am Tablet „Praktikum: Ja“ angibt, kommt seit 0.21.0 über die FWKO-App der Freiwilligenkoordination zu uns: als Interessent mit Kennzeichen „bei der FWKO“, Kurzinfo „Erstgespräch TT.MM.“, Telefonnummer und Profilfoto. Admin und Übungsleiter bekommen dazu eine Benachrichtigung.'],
      ['Testeinträge', 'Aus dem Testmodus der Tablet-App kommen Personen mit gelbem Kennzeichen „Test“. Sie bekommen keine Erinnerungen und zählen nicht im Bericht, in der Anwesenheitsliste und im Export. Nach dem Test auf der Personenkarte „Testeintrag löschen“ antippen – das entfernt auch Termine und Anwesenheiten; kurz danach geht noch „Rückgängig“.'],
      ['Aus der FWKO-App', 'Unterlagen, Schnupperdienste und das Weiterleiten an den Bezirk trägt die Freiwilligenkoordination in ihrer FWKO-App ein. Auf der Personenkarte steht das unter „Stand bei der FWKO“ (nur ansehen): je Unterlage „da seit …“ oder „fehlt noch“, beide Schnupperdienste, „An den Bezirk“, „WhatsApp-Community“ und ob weitere Dienste freigegeben sind. Die Haken A01–A05 setzt die FWKO automatisch. „FWKO erinnern“ öffnet WhatsApp an die FWKO mit fertigem Text (Nummer: Mehr → Erinnerungen, Admin). Mit „In Community aufgenommen“ wird die Person „In Ausbildung“ – das steht dann auch in der FWKO-App. Beendet die FWKO eine Person, fragt die App „Auch hier ausscheiden?“: Ja = Ausscheiden mit gleichem Grund, Nein = oranges Kennzeichen „in FWKO beendet“ und der Knopf „Bei der FWKO wieder aufnehmen“. Scheidest du hier jemanden aus, fragt umgekehrt die FWKO-App. Hat die Person beim Erstgespräch dem Steckbrief zugestimmt, schickt ihn die FWKO nach der Community noch in die WhatsApp-Gruppe – hier ändert sich dadurch nichts.'],
      ['Liste', 'Suche nach Namen, Filter „In Ausbildung“, „Interessenten“, „Offene Punkte“ (keiner aktiv = alle) und Sortierung nach Dringlichkeit, Name, Fortschritt, Eintritt oder Anwesenheit. Der Balken zeigt den Fortschritt, darunter der wichtigste offene Punkt.'],
      ['Neue Person', '„+ Person“ legt Interessenten an. Mit „In Community aufgenommen“ wird daraus ein Volontär in Ausbildung – ab diesem Datum laufen die Fristen. Das geht erst, wenn bei der FWKO alle Unterlagen da sind und alles an den Bezirk weitergeleitet ist (ohne FWKO: alle Punkte vor der Community erledigt); vorher ist der Knopf grau mit Schloss.'],
      ['Telefon', 'Links Flagge und Vorwahl antippen, um das Land zu wählen (Standard Österreich +43). Rechts die Nummer eintippen, z. B. 0664 1234567 – sie wird gleich nach Landesbrauch gruppiert, die führende 0 fällt weg. Gespeichert wird z. B. +43 664 123 45 67. Für andere Länder „Anderes Land“ wählen und mit + eingeben.'],
      ['Doppelt oder Fehleintrag', 'Gibt es den Namen schon, warnt die App. Nochmal „Speichern“ legt trotzdem an. Fehleinträge ohne Termine und Anwesenheit löschst du unter „Bearbeiten“ → „Person löschen“. Sonst „Ausscheiden“ verwenden.'],
      ['Personenkarte', 'Haken antippen = erledigt (nochmal antippen = offen). Unter jedem Kurs und der Prüfung schaltest du den Status um: Offen · Angemeldet · Teilgenommen bzw. Bestanden / Nicht bestanden. Ist der Anmeldeschluss schon vorbei, fragt die App beim Zuteilen und bei „Angemeldet“: „Hat sich rechtzeitig angemeldet“ (nur nachgetragen, mit Datum) oder „Nachmeldung (Ausnahme)“. Zeile antippen → Anmeldedatum und Nachmeldung nachträglich ändern. „Anderer Termin“ ersetzt einen Termin, bei Terminen aus der alten Tabelle gibt es „Termin korrigieren“. Nach nicht bestandener Prüfung folgen WH1 und WH2 (max. 3 Antritte). Nur Admin: War ein Kurs schon (z. B. vor der App), unten im Fenster „Vergangene Termine anzeigen“ antippen, Termin wählen und das Ergebnis angeben. Den Termin vorher im Terminkatalog anlegen.'],
      ['Erinnern', '„Erinnern“ öffnet eine fertige Nachricht. Mehrere Punkte antippen ergibt eine gemeinsame Nachricht. Senden per WhatsApp oder SMS. „Plan schicken“ sendet alle Termine mit Anmeldeschluss.'],
      ['Bearbeiten', 'Telefon, Kurz- und Langnotiz, Dienstnummer, Community-Eintritt und Abwesenheiten (Erinnerungen pausieren). „Abschließen“ und „Ausscheiden“ verschieben die Person in die Historie und löschen die Telefonnummer.'],
      ['Historie', 'Unter Volontäre → Historie: Abgeschlossene und Ausgeschiedene nach Jahr, mit Wiederholungen und Kennzahlen.']]],
    ['Übung', [
      ['Anlegen', '„+ Übung“: Datum, Zeit, Thema, Kursleiter. „Themenplan teilen“ schickt die nächsten Übungen als Text in die Gruppe. Bearbeiten und löschen über den Stift in der Übung.'],
      ['Team und Kopieren', 'Wer Kursleiter ist, wird im Team automatisch angehakt. „Kopieren für nächste Woche“ in der Übung legt dieselbe Übung (Zeit, Thema, Team) 7 Tage später an.'],
      ['Einladung und Zusagen', '„Einladung“ erstellt einen Text mit Link für die WhatsApp-Community. Volontäre wählen ihren Namen, bestätigen mit den letzten 3 Ziffern ihrer Handynummer und sagen zu oder ab – änderbar bis 30 Minuten nach Beginn. Im selben Fenster siehst du alle Antworten und erinnerst Offene einzeln. Am Vortag erinnert dich „Aktuell“ an die Erinnerung.'],
      ['QR-Check-in', '„QR-Code“ zeigen oder ausdrucken. Volontäre scannen ihn, wählen ihren Namen, bestätigen mit den letzten 3 Ziffern ihrer Handynummer und unterschreiben am eigenen Handy. Auf Wunsch merkt sich ihr Handy Name und Ziffern. Ohne hinterlegte Nummer bitte manuell eintragen. Du bestätigst sie danach in der Liste („Bestätigen“ oder „Alle bestätigen“). Der Code gilt ab 1 Stunde vor Beginn bis 1 Stunde nach Ende.'],
      ['Gruppen nach Zusage', 'In der Übung stehen die Namen unter „Antippen, wer da ist“ in drei Gruppen zum Auf- und Zuklappen: „Zugesagt“, „Keine Antwort“ und „Abgesagt“, rechts die Anzahl. „Abgesagt“ ist anfangs zu – wer trotzdem kommt, findest du dort.'],
      ['Namen beim Check-in', 'Beim QR-Check-in stehen die Namen in drei Gruppen zum Auf- und Zuklappen: „Zugesagt“, „Keine Antwort“ und „Abgesagt“ (aus dem Zusage-Link). Im Zusage-Link selbst wählen Volontäre ihren Namen aus einer Auswahlliste, sortiert nach Vorname.'],
      ['Anwesenheitsliste (PDF)', 'In der Liste stehen alle, die da waren: zuerst der Kursleiter (steht auch oben im Kopf), dann das Team der Übung, dann die Volontäre mit Unterschrift. So sieht auch die Dienstplanung sofort, wer teilgenommen hat.'],
      ['Manuell eintragen', 'Person antippen = anwesend, danach unterschreibt sie mit dem Finger auf deinem Handy. Das Uhr-Symbol setzt eine abweichende Zeit.'],
      ['Abschließen und PDF', 'Erst wenn alle unterschrieben haben und bestätigt sind, lässt sich die Übung abschließen. Steht außer dem Kursleiter noch jemand im Team, fragt die App, wer wirklich da war – nur diese kommen auf die Liste und bekommen die Stunden. „PDF teilen“ schickt die Anwesenheitsliste mit Unterschriften – über „Teilen“ Outlook wählen. Danach „versendet“ bestätigen.'],
      ['Unterschriften und Ablage', 'Beim Abschließen legt die App die Anwesenheitsliste als PDF in Google Drive ab („Exporte“). In der Nacht kommen die einzelnen Unterschrift-Bilder in den Papierkorb – die PDF mit allen Unterschriften bleibt, und „PDF teilen“ schickt genau diese. Wird eine Übung nicht abgeschlossen, passiert das nach 3 Tagen. Wer nach dem Löschen über „Wieder öffnen“ dazukommt oder entfernt wird, steht nach dem Abschließen auf einer eigenen Seite „Nachtrag“ der Liste (mit „Nachtrag vom … , Name“); das dauert 1–2 Minuten.'],
      ['Wieder öffnen', 'Eine abgeschlossene Übung öffnest du über die Karte unter „Heute“ („Ansehen“) oder unter „Vergangen“. „Vergangen“ lässt sich auf- und zuklappen, mit Jahresfilter und „Weitere anzeigen“. Dort öffnet „Wieder öffnen“ sie erneut, um Anwesenheit nachzutragen. Danach wieder abschließen und neu versenden. „Versand-Vermerk zurücknehmen“ macht ein versehentliches „Ja, versendet“ rückgängig.'],
      ['Anwesenheitsverlauf', 'Wer bei den letzten 10 Übungen da war, Quote und Trend. Export als Tabelle.']]],
    ['Stunden', [
      ['Eintragen', '„+ Tätigkeit“: Datum, Von/Bis (Stunden rechnen sich selbst), was gemacht wurde und wer dabei war. Gemeinsame Tätigkeiten zählen für jede beteiligte Person.'],
      ['Übungen', 'Stunden aus Übungen zählen für alle, die im Team der Übung stehen (ohne Angabe der Kursleiter; beim Abschließen fragt die App, wer wirklich da war). Sie sind über die Anwesenheitsliste der Übung gebucht. Deshalb stehen sie in der Monatsübersicht nur zur Info und nicht im Stunden-PDF. In Statistik und Bericht zählen sie mit. „Liste nicht versendet“ heißt: Die Anwesenheitsliste dieser Übung ist noch nicht verschickt, die Stunden sind also noch nirgends gebucht. Klein unter der großen Zahl steht „gesamt“ (Zusatz-Tätigkeiten und Übungen zusammen), nur zum Überblick.'],
      ['Übermitteln', 'Pro Person „PDF“ → über Outlook senden → „versendet“ bestätigen. „Gemeinsam als ein PDF versenden“ fasst mehrere Personen zusammen. Der Haken markiert ohne PDF. Jeder kann für jeden übermitteln.'],
      ['Statistik', '„Statistik ansehen“: Kennzahlen mit Vorjahresvergleich, Stunden pro Monat, Verlauf, Anteil je Person, Jahresvergleich und häufigste Tätigkeiten. Antippen zeigt genaue Werte.']]],
    ['Aufgaben', [
      ['Verteilen', '„+ Aufgabe“: was, für wen (Auswahlliste, du stehst ganz oben), bis wann, optional zu welcher Übung. Jeder kann jedem eine Aufgabe geben.'],
      ['Excel-Datei', 'Unten in der Statistik: „Stunden als Excel-Datei (CSV)“ – alle Einträge des gewählten Jahres (und der gewählten Person) mit Datum, Art und Stunden.'],
      ['Übersicht', 'Oben die Zähler „für mich · vergeben · alle offen · erledigt“: Sie zeigen, wessen Aufgaben du siehst, und zählen über alle Reiter. Text antippen = bearbeiten, Kästchen = erledigt (mit „Rückgängig“). Neue Aufgaben werden beim Start und per Benachrichtigung gemeldet.'],
      ['Reiter', 'Darunter die Reiter „Übung“ (Aufgaben, die zu einer Übung gehören) und „Allgemein“ (alle anderen). Die Zahl in Klammern zeigt, wie viele Aufgaben der gewählten Sicht im Reiter liegen. Ein roter Kreis zählt überfällige. Die App merkt sich Zähler und Reiter; liegt beim Öffnen nur in einem anderen Reiter etwas Überfälliges, zeigt sie diesen. „+ Aufgabe“ im Reiter „Übung“ schlägt die nächste Übung vor. Ab Version 1.0.0 kommt der Reiter „Feedback“ dazu.']]],
    ['Mehr', [
      ['Aufbau', '„Mehr“ unten rechts ist in Bereiche gegliedert: Mein Gerät, Dokumente, Übungen, Erinnerungen, Vorlagen & Kataloge, Auswertungen, Team (Admin) und Hilfe. „Dokumente“ führt direkt zur Liste, die anderen Bereiche öffnen ein eigenes Untermenü.'],
      ['Benachrichtigungen', 'Unter „Mein Gerät“ schaltest du sie für dieses Handy ein. „Test senden“ prüft die Zustellung. Unter „Erinnerungen“ steht für jedes Thema, wann erinnert wird und wer es bekommt („an: …“, „auch du“). Der Admin stellt das über das Zahnrad rechts oben an jeder Karte ein: Zeitpunkte mit Auswahllisten und „Wer bekommt es?“ (Feld antippen = ein/aus). „Standard“ setzt das Thema zurück, erst „Speichern“ gilt. Was überfällig ist, kommt je nach Einstellung montags, Montag und Donnerstag, täglich oder gar nicht nochmal.'],
      ['Benachrichtigung antippen', 'Öffnet direkt das Ziel: eine neue Aufgabe öffnet genau diese Aufgabe. Hat die Morgen-Zusammenfassung nur einen Punkt, öffnet sie die Person (der Punkt ist gelb hervorgehoben), die Übung oder die Aufgabe. Bei mehreren Punkten öffnet sie „Aktuell“.'],
      ['Übungen', 'Standardzeit neuer Übungen und nach wie vielen Tagen der Hinweis „Anwesenheitsliste nicht versendet“ kommt. Ändern dürfen Admin und Übungsleiter.'],
      ['Nachrichtenvorlagen', 'Alle Texte für Erinnerungen, Einladungen und den Ausbildungsplan anpassen. {Vorname} usw. werden beim Senden ersetzt.'],
      ['Terminkatalog', 'Kurse, Übungstage und Prüfungen mit Anmeldeschluss. Antippen = bearbeiten, vergangene Termine über den Link unten einblenden.'],
      ['Verlauf', 'Jede Änderung mit Zeit und Person, Feldänderungen lassen sich zurücksetzen.'],
      ['Nutzerkonten (Admin)', 'Einladen, weiteres Gerät hinzufügen, sperren. Rollen: Admin (alles plus Nutzer), Übungsleiter (alles), Support (Übungen, Anwesenheit, Aufgaben, eigene Stunden), Hospitant (nur ansehen), Ortsstellenleitung (ansehen plus Bericht). „Rolle ändern“ weist eine andere Rolle zu.'],
      ['Namen der Nutzer', 'Neue Nutzer immer mit Vor- und Nachname. „Name ändern“ korrigiert einen Namen – auch als Kursleiter in bisherigen Übungen. Gleiche Namen sind nicht erlaubt.'],
      ['Bericht', 'Mehr → Auswertungen → Bericht zeigt für ein Jahr Volontäre, Kurse, Prüfungen, Übungen und die Stunden des Teams. „Als PDF teilen“ schickt ihn z. B. an die Ortsstellenleitung. Sichtbar für Admin, Übungsleiter und Ortsstellenleitung.'],
      ['Dokumente', 'Mehr → Dokumente: einklappbare Gruppen, eine je Ordner in Google Drive unter „Dokumente“, mit Untergruppen für Ordner darin (neuer Ordner = neue Gruppe nach „Liste aktualisieren“; Nummer vorne im Ordnernamen legt die Reihenfolge fest). Zeile antippen zeigt das PDF direkt in der App (mit + und − zoomen), der Pfeil rechts sendet es weiter, „Im PDF-Reader öffnen“ nutzt das Programm des Handys. Welche Gruppen offen sind, merkt sich das Handy.'],
      ['Hilfe und Versionen', 'Das „?“ oben rechts öffnet in jedem Bereich das passende Kapitel dieser Anleitung. Unter „Versionen“ stehen alle Neuerungen.'],
      ['Einführung', '„Kurze Einführung“ zeigt nochmal, was deine Rolle in der App tun kann.'],
      ['Schrift und Gerät', 'Drei Schriftgrößen. „Dieses Gerät abmelden“ löscht die App-Daten am Handy, danach braucht es eine neue Einladung.'],
      ['PIN ändern', 'Mehr → Mein Gerät → „PIN ändern“: aktuelle PIN eingeben, neue PIN festlegen und zur Bestätigung noch einmal eingeben. Die neue PIN gilt nur auf diesem Handy; auf anderen Geräten bleibt deren PIN.']]],
    ['Häufige Fragen', [
      ['Die App zeigt eine alte Version', 'App ganz schließen (aus der Übersicht wischen) und neu öffnen. Die Version steht unter Mehr → Hilfe → Versionen.'],
      ['Oben steht „Fehler beim Abgleich“ oder lange „offline“', 'Internet prüfen und den Punkt oben antippen. Bleibt es so, dem Admin Bescheid geben – deine Einträge bleiben am Handy gespeichert.'],
      ['PIN ändern', 'Mehr → Mein Gerät → „PIN ändern“. Dafür brauchst du die aktuelle PIN.'],
      ['PIN vergessen', 'Nach drei Fehlversuchen „Gerät abmelden“ wählen und beim Admin eine neue Einladung holen.'],
      ['Handy verloren', 'Admin sperrt die Person unter Nutzerkonten. Danach neu einladen.'],
      ['Eine Änderung war falsch', 'Status und Felder direkt korrigieren, Abhaken nochmal antippen, oder im Verlauf „Zurücksetzen“.']]],
  ];
  function seiteAnleitung() {
    const q = (S.anlSuche || '').toLowerCase();
    let h = kopf('Anleitung der App', 'Version ' + APP_VERSION, { zurueck: '#/mehr/hilfe' }) + '<main class="inhalt">' +
      '<label class="suche" style="margin:0">' + ICON.lupe + '<input type="search" id="anl-suche" placeholder="In der Anleitung suchen" aria-label="In der Anleitung suchen" value="' + esc(S.anlSuche || '') + '"></label>' +
      '<div id="anl-inhalt">' + anleitungHtml(q) + '</div></main>' + leiste('mehr');
    return h;
  }
  function anleitungHtml(q) {
    let h = '', treffer = 0;
    if (!q) h += '<div class="auswahl inhaltsverz">' + ANLEITUNG.map((k, i) => '<a class="chip" href="#/anleitung" data-act="anl-sprung" data-i="' + i + '">' + esc(k[0]) + '</a>').join('') + '</div>';
    ANLEITUNG.forEach((k, i) => {
      const punkte = k[1].filter((p) => !q || (k[0] + ' ' + p[0] + ' ' + p[1]).toLowerCase().indexOf(q) >= 0);
      if (!punkte.length) return;
      treffer += punkte.length;
      h += '<details class="anl" id="anl-' + i + '"' + (q ? ' open' : '') + '><summary>' + esc(k[0]) + '<span class="klein">' + punkte.length + '</span></summary>' +
        punkte.map((p) => '<div class="anl-punkt"><div class="fett">' + esc(p[0]) + '</div><div>' + esc(p[1]) + '</div></div>').join('') + '</details>';
    });
    if (q && !treffer) h += '<div class="leer">Nichts gefunden.</div>';
    return h;
  }

  // ── Push-Benachrichtigungen ────────────────────────────────
  const istIos = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const istInstalliert = () => (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  function pushMoeglich() { return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window; }
  async function pushStatus() {
    S.push = S.push || {};
    if (!pushMoeglich()) { S.push.geprueft = true; return; }
    try {
      const reg = await navigator.serviceWorker.getRegistration();
      const sub = reg && (await reg.pushManager.getSubscription());
      S.push.an = !!sub && Notification.permission === 'granted';
    } catch (e) { S.push.an = false; }
    S.push.geprueft = true;
  }
  function pushKarte() {
    const P = S.push || {};
    if (!P.geprueft) { pushStatus().then(() => { if (route()[0] === 'mehr' && !S.modal) render(); }); return '<div class="karte"><div class="klein">Wird geprüft …</div></div>'; }
    const uhr = einstellung('Erinnerung_Uhrzeit', '07:00');
    if (!pushMoeglich()) {
      return '<div class="karte"><div class="fett">Auf diesem Gerät nicht verfügbar</div><div class="klein">' + (istIos() && !istInstalliert()
        ? 'Auf dem iPhone gehen Benachrichtigungen nur, wenn die App installiert ist: in Safari auf Teilen → „Zum Home-Bildschirm“, dann die App von dort öffnen.'
        : 'Dieser Browser unterstützt keine Benachrichtigungen. Am besten die App über Chrome (Android) oder Safari (iPhone) installieren.') + '</div></div>';
    }
    if (Notification.permission === 'denied') return '<div class="karte"><div class="fett">Blockiert</div><div class="klein">Benachrichtigungen wurden für diese App abgelehnt. Erlauben kannst du sie in den Einstellungen des Handys bei dieser App (bzw. in Chrome bei der Website).</div></div>';
    if (P.an) {
      return '<div class="karte gruen"><div class="fett">Eingeschaltet</div><div class="klein" style="color:#1D4F2A">Jeden Morgen um ' + esc(uhr) + ' eine Zusammenfassung, wenn etwas ansteht. Neue Aufgaben für dich kommen sofort.</div>' +
        '<div class="knopfreihe"><button class="knopf" data-act="push-test"' + (P.arbeitet ? ' disabled' : '') + '>Test senden</button><button class="knopf" data-act="push-aus"' + (P.arbeitet ? ' disabled' : '') + '>Ausschalten</button></div></div>';
    }
    return '<div class="karte"><div class="fett">Ausgeschaltet</div><div class="klein">Einschalten, damit dich die App morgens an Fristen, Anmeldeschlüsse und Übungen erinnert und neue Aufgaben sofort meldet. Gilt nur für dieses Gerät.</div>' +
      '<button class="knopf haupt" data-act="push-ein"' + (P.arbeitet ? ' disabled' : '') + '>' + (P.arbeitet ? 'Wird eingerichtet …' : 'Benachrichtigungen einschalten') + '</button></div>';
  }
  function b64zuBytes(s2) { const b = atob(s2.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s2.length + 3) % 4)); const o = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) o[i] = b.charCodeAt(i); return o; }
  // Der Service Worker braucht Adresse und Geräteschlüssel, um den Text einer Benachrichtigung abzuholen
  function metaSpeichern() {
    try {
      if (!S.auth || !('caches' in window)) return;
      caches.open('volo-meta').then((c) => c.put(new URL('__volo_meta', document.baseURI).href, new Response(JSON.stringify({ apiUrl: apiUrl(), key: S.auth.key }), { headers: { 'Content-Type': 'application/json' } })));
    } catch (e) { /* ohne Push nicht nötig */ }
  }
  async function pushEin() {
    S.push = S.push || {}; S.push.arbeitet = true; render();
    try {
      if (!navigator.onLine) throw new Error('Dafür braucht es Internet.');
      const erlaubnis = await Notification.requestPermission();
      if (erlaubnis !== 'granted') throw new Error(erlaubnis === 'denied' ? 'Benachrichtigungen wurden abgelehnt.' : 'Keine Erlaubnis erteilt.');
      const reg = await navigator.serviceWorker.ready;
      const k = await api({ action: 'push_schluessel', key: S.auth.key });
      if (!k.ok) throw new Error(k.fehler || 'Schlüssel fehlt');
      let sub = await reg.pushManager.getSubscription();
      if (sub) await sub.unsubscribe();
      sub = await Promise.race([
        reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64zuBytes(k.key) }),
        new Promise((_, nein) => setTimeout(() => nein(new Error('Der Push-Dienst des Handys antwortet nicht. Bitte später erneut versuchen.')), 20000)),
      ]);
      const r = await api({ action: 'push_anmelden', key: S.auth.key, abo: sub.toJSON(), geraet: (istIos() ? 'iPhone' : /Android/.test(navigator.userAgent) ? 'Android' : 'Browser') });
      if (!r.ok) throw new Error(r.fehler);
      metaSpeichern();
      S.push.an = true;
      toast('Benachrichtigungen sind eingeschaltet.');
    } catch (e) {
      toast('Nicht möglich: ' + (e.message || e));
    } finally {
      S.push.arbeitet = false; render();
    }
  }
  async function pushAus(still) {
    try {
      const reg = await navigator.serviceWorker.getRegistration();
      const sub = reg && (await reg.pushManager.getSubscription());
      if (sub) { if (S.auth) api({ action: 'push_abmelden', key: S.auth.key, endpoint: sub.endpoint }).catch(() => {}); await sub.unsubscribe(); }
    } catch (e) { /* nichts */ }
    S.push = { geprueft: true, an: false };
    if (!still) { toast('Benachrichtigungen ausgeschaltet.'); render(); }
  }

  // ── Fenster (Formulare) ─────────────────────────────────────
  function fenster(titel, inhalt) {
    return '<div class="ueberlagerung" data-act="fenster-zu-hintergrund"><div class="fenster" role="dialog" aria-modal="true" aria-label="' + esc(titel) + '"><div class="fenster-kopf"><h2>' + esc(titel) + '</h2><button class="schliessen" data-act="fenster-zu" aria-label="Schließen">×</button></div>' + inhalt + '</div></div>';
  }
  function feld(label, name, wert, typ, extra) {
    return '<label class="feld">' + esc(label) + '<input name="' + name + '" type="' + (typ || 'text') + '" value="' + esc(wert || '') + '" ' + (extra || '') + '></label>';
  }
  function auswahlFeld(label, name, optionen, wert, extra) {
    return '<label class="feld">' + esc(label) + '<select name="' + name + '" ' + (extra || '') + '>' + optionen.map((o) => { const v = Array.isArray(o) ? o[0] : o, t = Array.isArray(o) ? o[1] : o; return '<option value="' + esc(v) + '"' + (String(v) === String(wert) ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '</select></label>';
  }
  function rolleWahl(aktuell) {
    return '<div class="feld">Rolle<div style="display:flex;flex-direction:column;gap:0.45rem">' + ROLLEN.map((r) =>
      '<label class="karte" style="flex-direction:row;align-items:center;gap:0.65rem;padding:0.65rem 0.8rem;cursor:pointer"><input type="radio" name="rolle" value="' + esc(r[0]) + '"' + (r[0] === aktuell ? ' checked' : '') + ' style="width:1.3rem;height:1.3rem;accent-color:#C8001A;flex:none"><span class="wachsen"><span class="fett" style="display:block">' + esc(r[0]) + '</span><span class="klein">' + esc(r[1]) + '</span></span></label>').join('') + '</div></div>';
  }
  function fensterHtml() {
    const m = S.modal;
    const d = D();
    switch (m.typ) {
      case 'erinnerung': return eriFenster(m.t);
      case 'fwko-nummer': return fenster('Handynummer der FWKO', '<form data-form="einst-fwko" style="display:flex;flex-direction:column;gap:0.75rem" novalidate><div class="klein">Für „FWKO erinnern“ auf der Personenkarte und unter „Aktuell“: öffnet WhatsApp an diese Nummer.</div>' + telefonFeld(fwkoTelefon()) + '<button class="knopf haupt breit" type="submit">Nummer speichern</button></form>');
      case 'hint': return fenster('Hinweis', '<p style="margin:0;font-size:1.05rem">' + esc(m.text) + '</p><button class="knopf" data-act="fenster-zu">OK</button>');
      case 'hilfe': return fenster('Hilfe', hilfeHtml(m.bereich));
      case 'neu': return fenster('Neu in Version ' + APP_VERSION, '<ul style="margin:0;padding-left:1.2rem;display:flex;flex-direction:column;gap:0.5rem">' + NEU_IN_VERSION.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul><div class="knopfreihe"><button class="knopf haupt" data-act="fenster-zu">Verstanden</button><a class="knopf" href="#/versionen">Alle Versionen</a></div>');
      case 'person': {
        const p = m.id ? person(m.id) : { Status: 'Interessent' };
        return fenster(m.id ? 'Person bearbeiten' : 'Neue Person', '<form data-form="person" style="display:flex;flex-direction:column;gap:0.75rem">' +
          '<div class="felder2">' + feld('Vorname', 'Vorname', p.Vorname, 'text', 'required') + feld('Nachname', 'Nachname', p.Nachname, 'text', 'required') + '</div>' +
          telefonFeld(p.Telefon) +
          ((!m.id || p.Status === 'Interessent' || p.Status === 'In Ausbildung') ? auswahlFeld('Status', 'Status', ['Interessent', 'In Ausbildung'], p.Status) : '') +
          (m.id && (p.Status === 'Abgeschlossen' || p.Status === 'Ausgeschieden') ? '<div class="felder2">' + feld(p.Status + ' am', 'Ende_am', p.Ende_am, 'date') + (p.Status === 'Ausgeschieden' ? auswahlFeld('Grund', 'Ende_Grund', GRUENDE, p.Ende_Grund || 'Kein Interesse') : '<span></span>') + '</div>' + (p.Status === 'Ausgeschieden' ? feld('Kommentar', 'Ende_Kommentar', p.Ende_Kommentar) : '') : '') +
          feld('Kurzbemerkung (für die Übersicht, max. 40 Zeichen)', 'Bemerkung_kurz', p.Bemerkung_kurz, 'text', 'maxlength="40"') +
          '<label class="feld">Notiz (ausführlich, nur auf der Karte)<textarea name="Bemerkung">' + esc(p.Bemerkung || '') + '</textarea></label>' +
          (m.id ? feld('Dienstnummer (optional)', 'Dienstnummer', p.Dienstnummer) + '<div class="felder2">' + feld('In Community seit', 'Community_Eintritt', p.Community_Eintritt, 'date') + feld('Daten weitergeleitet am', 'Daten_weitergeleitet', p.Daten_weitergeleitet, 'date') + '</div>' +
            '<div class="abschnitt">Abwesenheit' + (p.Abwesend_von || p.Abwesend_bis ? '<button class="dezent mini-link loeschen-link" type="button" data-act="abw-leeren" style="margin-left:auto;text-transform:none;letter-spacing:0">Entfernen</button>' : '') + '</div><div class="felder2">' + feld('von', 'Abwesend_von', p.Abwesend_von, 'date') + feld('bis', 'Abwesend_bis', p.Abwesend_bis, 'date') + '</div>' + feld('Grund (z. B. Prüfungszeit, Urlaub)', 'Abwesend_Grund', p.Abwesend_Grund) : '') +
          '<button class="knopf haupt breit" type="submit">Speichern</button>' +
          (m.id ? (personLoeschbar(p) ? '<button class="dezent loeschen-link" type="button" data-act="person-loeschen" data-id="' + esc(p.ID) + '">' + (istTest(p) ? 'Testeintrag löschen' : 'Person löschen (Fehleintrag)') + '</button>' : '<div class="klein">Löschen geht nur ohne Termine und Anwesenheiten. Sonst „Ausscheiden“ verwenden.</div>') : '') + '</form>');
      }
      case 'fwko-erinnern': {
        const p = person(m.id), tel = fwkoTelefon();
        return fenster('FWKO erinnern', '<div class="klein">Öffnet WhatsApp ' + (tel ? 'an die FWKO (' + esc(tel) + ')' : '– die Nummer der FWKO ist noch nicht hinterlegt, WhatsApp fragt nach dem Kontakt') + '. Text änderbar:</div>' +
          '<form data-form="fwko-erinnern" style="display:flex;flex-direction:column;gap:0.75rem"><textarea name="text" rows="5" class="fw-text">' + esc(fwkoText(p)) + '</textarea>' +
          (!tel && istAdmin() ? '<div class="klein">Nummer eintragen: Mehr → Erinnerungen → „Handynummer der FWKO“.</div>' : '') +
          '<button class="knopf haupt breit" type="submit">' + ICON.wa.replace('<svg', '<svg width="20" height="20"') + 'In WhatsApp öffnen</button></form>');
      }
      case 'bild': {
        const p = person(m.id); if (!p) return '';
        const g = S.gross[p.FWKO_ID], b = g && g.v === p.Foto_Version ? g.b64 : fotoBild(p);
        return '<div class="bild-ueberlagerung" data-act="fenster-zu"><div class="bild-rahmen">' + (b ? '<img alt="Foto von ' + esc(name(p)) + '" src="data:image/jpeg;base64,' + b + '">' : '<span class="klein">Wird geladen …</span>') + '</div>' +
          '<b>' + esc(name(p)) + '</b><span class="klein">Foto von der FWKO</span><button class="bild-zu" data-act="fenster-zu"><span aria-hidden="true">×</span>Schließen</button><span class="bild-tipp">oder irgendwo antippen</span></div>';
      }
      case 'community': {
        const p = person(m.id);
        return fenster('In Community aufgenommen', '<p style="margin:0">' + esc(name(p)) + ' wird auf „In Ausbildung“ gesetzt. Ab diesem Datum laufen die Fristen.</p><form data-form="community" style="display:flex;flex-direction:column;gap:0.75rem">' + feld('Aufgenommen am', 'datum', heute(), 'date', 'required') + '<button class="knopf haupt breit" type="submit">Bestätigen</button></form>');
      }
      case 'abschliessen': {
        const p = person(m.id);
        return fenster('Abschließen', '<p style="margin:0">' + esc(name(p)) + ' hat die Ausbildung abgeschlossen. Die Person wandert in die Historie, die Telefonnummer wird gelöscht.</p><form data-form="abschliessen" style="display:flex;flex-direction:column;gap:0.75rem">' + feld('Abgeschlossen am (Prüfungsdatum)', 'datum', heute(), 'date', 'required') + '<button class="knopf haupt breit" type="submit">Abschließen</button></form>');
      }
      case 'ausscheiden': {
        const p = person(m.id);
        return fenster('Ausscheiden', '<p style="margin:0">' + esc(name(p)) + ' ist nicht mehr tätig. Die Person wandert in die Historie, die Telefonnummer wird gelöscht. Eine nicht bestandene Prüfung ist kein Ausscheiden.</p><form data-form="ausscheiden" style="display:flex;flex-direction:column;gap:0.75rem">' +
          auswahlFeld('Grund', 'grund', GRUENDE, 'Kein Interesse') + '<label class="feld">Kommentar (bei „Sonstiges“ Pflicht)<textarea name="kommentar"></textarea></label>' + feld('Datum', 'datum', heute(), 'date', 'required') + '<button class="knopf haupt breit" type="submit">Ausscheiden</button></form>');
      }
      case 'zuteilen': {
        const p = person(m.id);
        const art = m.art;
        const stand = terminStand(p, art);
        const b1 = zutFuer(p.ID, 'Block 1').filter((z) => ['verschoben', 'verpasst'].indexOf(z.Ergebnis) < 0).pop();
        const abB1 = art === 'Block 2' && b1 ? termin(b1.Termin_ID).Beginn : '';
        const ts = d.Termine.filter((t) => t.Art === art && t.Aktiv !== 'nein' && t.Beginn >= heute() && (!abB1 || t.Beginn > abB1)).sort((a, b) => String(a.Beginn).localeCompare(String(b.Beginn)));
        const varianteB1 = b1 ? termin(b1.Termin_ID).Variante : '';
        const nb = art === 'Prüfung' ? zutFuer(p.ID, 'Prüfung').filter((z) => z.Ergebnis === 'nicht bestanden').length : 0;
        let inhalt = '<p style="margin:0">' + esc(name(p)) + (stand.zut ? ' · bisher: ' + esc(termin(stand.zut.Termin_ID).Art + ' ' + lang(termin(stand.zut.Termin_ID).Beginn)) : '') + '</p>';
        if (stand.zut) {
          const bt = termin(stand.zut.Termin_ID);
          const std = m.ersetzen || /^Übernahme/i.test(bt.Variante || '') ? 'ersetzen' : bt.Beginn < heute() ? 'verpasst' : 'verschoben';
          inhalt += '<div class="feld">Was passiert mit dem bisherigen Termin?<div style="display:flex;flex-direction:column;gap:0.4rem">' +
            [['verschoben', 'Verschoben (Person geht später)'], ['verpasst', 'Verpasst (nicht teilgenommen)'], ['ersetzen', 'War falsch eingetragen, einfach ersetzen']].map((o) =>
              '<label class="zeile" style="font-weight:500"><input type="radio" name="alt" value="' + o[0] + '" form="zuteilen-form" ' + (o[0] === std ? 'checked' : '') + ' style="width:1.3rem;height:1.3rem;accent-color:#C8001A">' + o[1] + '</label>').join('') + '</div></div>';
        }
        if (art === 'Prüfung' && nb) inhalt += '<div class="hinweis-box">Das wird Antritt ' + (nb + 1) + ' von 3 (WH' + nb + ').</div>';
        // Seit 0.24.0: Nur der Admin kann einen Termin nachtragen, der schon vorbei ist (z. B. Kurs vor der App)
        const vorbeiTs = istAdmin() ? d.Termine.filter((t) => t.Art === art && t.Aktiv !== 'nein' && t.Beginn && t.Beginn < heute() && (!abB1 || t.Beginn > abB1)).sort((a, b) => String(b.Beginn).localeCompare(String(a.Beginn))) : [];
        const mitVorbei = !!(m.vergangen && vorbeiTs.length);
        const anzahl = ts.length + (mitVorbei ? vorbeiTs.length : 0);
        if (!ts.length && !mitVorbei) inhalt += '<div class="leer">Keine ' + (vorbeiTs.length ? 'kommenden ' : 'passenden ') + 'Termine im Katalog. <a href="#/termine">Termin anlegen</a></div>';
        const hatVorschlag = art === 'Block 2' && varianteB1 && ts.some((t) => t.Variante === varianteB1);
        const erster = ts.find((t) => hatVorschlag ? t.Variante === varianteB1 : true);
        const ersterSpaet = !!(erster && erster.Anmeldeschluss && erster.Anmeldeschluss < heute());
        const radio = 'style="width:1.4rem;height:1.4rem;accent-color:#C8001A;flex:none"';
        inhalt += '<form data-form="zuteilen" id="zuteilen-form" novalidate style="display:flex;flex-direction:column;gap:0.5rem">' + ts.map((t, i) => {
          const spaet = t.Anmeldeschluss && t.Anmeldeschluss < heute();
          const vorschlag = art === 'Block 2' && varianteB1 && t.Variante === varianteB1;
          return '<label class="karte" style="flex-direction:row;align-items:center;cursor:pointer"><input type="radio" name="termin" value="' + t.ID + '" data-spaet="' + (spaet ? '1' : '') + '" data-schluss="' + esc(t.Anmeldeschluss || '') + '" ' + ((vorschlag || (!hatVorschlag && i === 0)) ? 'checked' : '') + ' style="width:1.4rem;height:1.4rem;accent-color:#C8001A"><div class="wachsen"><div class="fett">' + esc(lang(t.Beginn) + (t.Ende && t.Ende !== t.Beginn ? ' – ' + lang(t.Ende) : '')) + (vorschlag ? ' · Vorschlag' : '') + '</div><div class="klein">' + esc((t.Variante ? t.Variante + ' · ' : '') + 'Anmeldeschluss ' + lang(t.Anmeldeschluss)) + (spaet ? ' · <b class="t-miss">vorbei</b>' : '') + '</div></div></label>';
        }).join('') +
          (mitVorbei ? '<div class="abschnitt">Schon vorbei · nur nachtragen</div>' + vorbeiTs.map((t, i) =>
            '<label class="karte" style="flex-direction:row;align-items:center;cursor:pointer;background:#F7F6F4"><input type="radio" name="termin" value="' + t.ID + '" data-vorbei="1" ' + (!ts.length && i === 0 ? 'checked' : '') + ' ' + radio + '><div class="wachsen"><div class="fett">' + esc(lang(t.Beginn) + (t.Ende && t.Ende !== t.Beginn ? ' – ' + lang(t.Ende) : '')) + '</div><div class="klein">' + esc((t.Variante ? t.Variante + ' · ' : '') + 'Kurs war schon') + '</div></div></label>').join('') : '') +
          (anzahl ? spaetWahl(erster && erster.Anmeldeschluss, !ts.length || !ersterSpaet) + nachtragWahl(art, ts.length > 0) + '<button class="knopf haupt breit" type="submit">Zuteilen</button>' : '') + '</form>';
        if (vorbeiTs.length) inhalt += '<button class="dezent klein-link" type="button" data-act="zut-vergangen">' + (m.vergangen ? 'Vergangene Termine ausblenden' : 'Vergangene Termine anzeigen (' + vorbeiTs.length + ')') + '</button>';
        else if (istAdmin()) inhalt += '<div class="klein">War der Kurs schon? Dann den Termin zuerst im <a href="#/termine">Terminkatalog</a> anlegen (auch mit vergangenem Datum).</div>';
        return fenster(art + ' zuteilen', inhalt);
      }
      case 'ergebnis': {
        const z = d.Zuteilungen.find((x) => x.ID === m.zid);
        const t = termin(z.Termin_ID);
        const opt = t.Art === 'Prüfung' ? ['bestanden', 'nicht bestanden', 'verpasst'] : ['teilgenommen', 'verpasst'];
        if (m.voll) {
          const box = 'style="width:1.4rem;height:1.4rem;accent-color:#C8001A;flex:none"';
          return fenster('Zuteilung · ' + t.Art, '<p style="margin:0">' + esc(name(person(z.Person_ID))) + ' · ' + esc(terminName(t) + ' ' + lang(t.Beginn)) + '</p>' + statusWahl(z, t.Art, true) +
            (z.Angemeldet_am ? '<label class="feld">Angemeldet am<input type="date" id="zut-ang-datum" data-zid="' + z.ID + '" value="' + esc(String(z.Angemeldet_am).slice(0, 10)) + '" max="' + heute() + '"></label>' : '') +
            '<label class="karte zeile" style="flex-direction:row;font-weight:600;cursor:pointer"><input type="checkbox" id="zut-nachmeldung" data-zid="' + z.ID + '"' + (z.Nachmeldung === 'ja' ? ' checked' : '') + ' ' + box + '> Nachmeldung (Ausnahme)</label>' +
            '<div class="klein">Jede Änderung steht im Verlauf.</div><button class="dezent loeschen-link" type="button" data-act="zut-entfernen" data-zid="' + z.ID + '">Zuteilung entfernen (falsch eingetragen)</button>');
        }
        return fenster('Ergebnis · ' + t.Art, '<p style="margin:0">' + esc(name(person(z.Person_ID))) + ' · ' + esc(lang(t.Beginn)) + '</p><div class="knopfreihe" style="flex-direction:column">' +
          opt.map((o) => '<button class="knopf ' + (o === 'bestanden' || o === 'teilgenommen' ? 'gruen' : '') + '" style="min-height:3.25rem" data-act="ergebnis-setzen" data-zid="' + z.ID + '" data-e="' + o + '">' + esc(STATUS_TEXT[o]) + '</button>').join('') + '</div>');
      }
      case 'angemeldet-wann': {
        const z = d.Zuteilungen.find((x) => x.ID === m.zid); if (!z) return '';
        const t = termin(z.Termin_ID);
        return fenster('Angemeldet · ' + t.Art, '<p style="margin:0">' + esc(name(person(z.Person_ID))) + ' · ' + esc(terminName(t) + ' ' + lang(t.Beginn)) + '</p><div class="klein">Anmeldeschluss war am ' + esc(lang(t.Anmeldeschluss)) + '.</div>' +
          '<form data-form="angemeldet-wann" novalidate style="display:flex;flex-direction:column;gap:0.5rem">' + spaetWahl(t.Anmeldeschluss, false) + '<button class="knopf haupt breit" type="submit">Speichern</button></form>');
      }
      case 'erinnern': {
        const p = person(m.id);
        const offen = punkte(p).filter((x) => x.st !== 'ok' && x.st !== 'reg');
        if (!m.ausw && m.text === undefined) { const erst = offen.slice().sort(dringVergleich)[0]; m.ausw = erst ? [offen.indexOf(erst)] : []; }
        const ausw = (m.ausw || []).filter((i) => offen[i]).sort((a, b) => a - b);
        const gewaehlt = ausw.map((i) => offen[i]);
        const eigene = m.anlass ? [] : eigeneVorlagen('person');
        const ev = m.vorlageId && eigene.find((v) => v.ID === m.vorlageId);
        const pk0 = gewaehlt[0] || {}, z0 = pk0.zut, t0 = z0 && termin(z0.Termin_ID);
        const text = m.text !== undefined ? m.text : ev ? fuellen(ev.Text, { Vorname: p.Vorname || '', Nachname: p.Nachname || '', Termin: t0 ? terminName(t0) : (pk0.art || ''), Beginn: t0 ? lang(t0.Beginn) : '', Anmeldeschluss: t0 ? lang(t0.Anmeldeschluss) : '', Punkt: gewaehlt.map((x) => x.anf ? x.anf.Name : x.art).filter(Boolean).join(', ') })
          : gewaehlt.length ? sammelNachricht(p, gewaehlt) : 'Hallo ' + p.Vorname + ', ';
        const anlass = m.anlass || (ev ? ev.Anlass + ' (eigene)' : gewaehlt.length > 1 ? 'Sammel-Erinnerung (' + gewaehlt.map(vorlageFuer).join(', ') + ')' : gewaehlt.length ? vorlageFuer(gewaehlt[0]) : '');
        return fenster(m.titel || (p.Vorname + ' erinnern'), (offen.length && !m.anlass ? '<div class="klein">Woran erinnern? Mehrere möglich.</div><div class="auswahl">' + offen.map((x, i) => { const an = ausw.indexOf(i) >= 0; return '<button class="chip ' + (an ? 'an' : '') + '" aria-pressed="' + an + '" data-act="erinnern-punkt" data-id="' + p.ID + '" data-i="' + i + '">' + (an ? '✓ ' : '') + esc(x.kurz) + '</button>'; }).join('') +
          (offen.length > 1 ? '<button class="chip" data-act="erinnern-alle">' + (ausw.length === offen.length ? 'Keine' : 'Alle') + '</button>' : '') + '</div>' : '') +
          (eigene.length ? '<label class="feld">Vorlage<select data-wahl="erinnern-vorlage"><option value="">Passend zum Punkt (automatisch)</option>' + eigene.map((v) => '<option value="' + esc(v.ID) + '"' + (v.ID === m.vorlageId ? ' selected' : '') + '>' + esc(v.Anlass) + '</option>').join('') + '</select></label>' : '') +
          '<label class="feld">Nachricht<textarea id="erinnern-text" style="min-height:8rem">' + esc(text) + '</textarea></label>' +
          (anlass ? '<div class="klein">Vorlage: <b>' + esc(anlass) + '</b> · <a href="#/vorlagen">Vorlagen bearbeiten</a></div>' : '') + '<div class="knopfreihe"><button class="knopf haupt" data-act="senden-wa" data-id="' + p.ID + '">WhatsApp</button><button class="knopf" data-act="senden-sms" data-id="' + p.ID + '">SMS</button></div>');
      }
      case 'abend': {
        const vl = m.vorlage && S.idx.abend[m.vorlage];
        const a = m.id ? S.idx.abend[m.id] : vl ? { Datum: plusTage(vl.Datum > heute() ? vl.Datum : heute(), 7), Von: vl.Von, Bis: vl.Bis, Thema: vl.Thema, Kursleiter: vl.Kursleiter, Team: teamVon(vl).join(',') } : { Datum: heute(), Von: einstellung('Uebungsabend_Von', '18:00'), Bis: einstellung('Uebungsabend_Bis', '20:00'), Kursleiter: S.auth.ich.Name };
        const team = m.id || vl ? teamVon(a) : [S.auth.ich.ID];
        const kl = aktiveNutzer().map((n) => n.Name);
        if (a.Kursleiter && kl.indexOf(a.Kursleiter) < 0) { const kn = D().Nutzer.find((n) => n.Name === a.Kursleiter); kl.push([a.Kursleiter, a.Kursleiter + nutzerZusatz(kn)]); }
        return fenster(m.id ? 'Übung bearbeiten' : vl ? 'Übung kopieren' : 'Neue Übung', '<form data-form="abend" style="display:flex;flex-direction:column;gap:0.75rem">' + feld('Datum', 'Datum', a.Datum, 'date', 'required') +
          '<div class="felder2">' + feld('Von', 'Von', a.Von, 'time') + feld('Bis', 'Bis', a.Bis, 'time') + '</div>' + feld('Thema', 'Thema', a.Thema, 'text', 'placeholder="z. B. Reanimation"') +
          auswahlFeld('Kursleiter', 'Kursleiter', kl, a.Kursleiter, 'id="kursleiter"') +
          '<div class="feld">Wer vom Team ist dabei? <span class="klein">(zählt für die Stunden, Kursleiter wird automatisch angehakt)</span><div class="auswahl">' + auswahlNutzer(team).map((n) => '<label class="chip"><input type="checkbox" name="team" value="' + n.ID + '" ' + (team.indexOf(n.ID) >= 0 ? 'checked' : '') + ' style="accent-color:#C8001A">' + esc(n.Name + nutzerZusatz(n)) + '</label>').join('') + verlorene(team).map((id) => '<input type="hidden" name="team" value="' + esc(id) + '">').join('') + '</div></div>' +
          '<button class="knopf haupt breit" type="submit">Speichern</button>' +
          (m.id ? '<button class="dezent loeschen-link" type="button" data-act="abend-loeschen" data-id="' + esc(m.id) + '">Übung löschen</button>' : '') + '</form>');
      }
      case 'zeit': {
        const w = d.Anwesenheiten.find((x) => x.ID === m.wid);
        const a = S.idx.abend[w.Abend_ID];
        return fenster('Abweichende Zeit', '<p style="margin:0">' + esc(name(person(w.Person_ID))) + ' · Übung ' + esc((a.Von || '') + '–' + (a.Bis || '')) + '</p><form data-form="zeit" style="display:flex;flex-direction:column;gap:0.75rem"><div class="felder2">' + feld('Von', 'Von_abweichend', w.Von_abweichend || a.Von, 'time') + feld('Bis', 'Bis_abweichend', w.Bis_abweichend || a.Bis, 'time') + '</div><button class="knopf haupt breit" type="submit">Speichern</button></form>');
      }
      case 'unterschrift': {
        const w = d.Anwesenheiten.find((x) => x.ID === m.wid);
        return fenster('Unterschrift · ' + name(person(w.Person_ID)), '<div class="zeile"><span class="wachsen fett">Bitte mit dem Finger unterschreiben</span><button class="knopf klein-k" data-act="sig-loeschen">Löschen</button></div><div class="unterschrift-feld"><canvas id="sig" width="700" height="300" aria-label="Unterschriftsfeld"></canvas><span id="sig-hinweis">Hier unterschreiben</span></div><button class="knopf haupt breit" data-act="sig-speichern" data-wid="' + w.ID + '" id="sig-ok" disabled>Unterschrift speichern</button>');
      }
      case 'taet': {
        const t = m.id ? S.idx.taet[m.id] : { Datum: heute(), Von: '', Bis: '' };
        const wer = m.id ? d.Taetigkeit_Personen.filter((x) => x.Taetigkeit_ID === m.id).map((x) => x.Nutzer_ID) : [S.auth.ich.ID];
        return fenster(m.id ? 'Tätigkeit bearbeiten' : 'Neue Tätigkeit', '<form data-form="taet" style="display:flex;flex-direction:column;gap:0.75rem">' + feld('Datum', 'Datum', t.Datum, 'date', 'required') +
          '<div class="felder2">' + feld('Von', 'Von', t.Von, 'time', 'data-calc') + feld('Bis', 'Bis', t.Bis, 'time', 'data-calc') + '</div>' + feld('Stunden', 'Stunden', t.Stunden !== undefined && t.Stunden !== '' ? String(t.Stunden).replace('.', ',') : '', 'text', 'inputmode="decimal" required') +
          feld('Was wurde gemacht?', 'Bemerkung', t.Bemerkung, 'text', 'required') + '<div class="feld">Wer war dabei?<div class="auswahl">' + auswahlNutzer(wer).map((n) => '<label class="chip" style="display:inline-flex;align-items:center;gap:0.4rem"><input type="checkbox" name="wer" value="' + n.ID + '" ' + (wer.indexOf(n.ID) >= 0 ? 'checked' : '') + ' style="accent-color:#C8001A">' + esc(n.Name + nutzerZusatz(n)) + '</label>').join('') + verlorene(wer).map((id) => '<input type="hidden" name="wer" value="' + esc(id) + '">').join('') + '</div></div>' +
          '<button class="knopf haupt breit" type="submit">Speichern</button>' + (m.id ? '<button class="dezent loeschen-link" type="button" data-act="taet-loeschen" data-id="' + esc(m.id) + '">Tätigkeit löschen</button>' : '') + '</form>');
      }
      case 'aufgabe': {
        const au = m.id ? d.Aufgaben.find((x) => x.ID === m.id) : null;
        const kommend = d.Uebungsabende.filter((a) => a.Datum >= heute() || (au && a.ID === au.Abend_ID)).sort((a, b) => a.Datum.localeCompare(b.Datum));
        const an = au ? au.An_Nutzer : S.auth.ich.ID;
        return fenster(au ? 'Aufgabe bearbeiten' : 'Neue Aufgabe', '<form data-form="aufgabe" style="display:flex;flex-direction:column;gap:0.75rem">' + feld('Was ist zu tun?', 'Titel', au ? au.Titel : '', 'text', 'required') +
          auswahlFeld('Für wen?', 'An_Nutzer', fuerWenOptionen(an), an) +
          feld('Bis wann? (optional)', 'Faellig_am', au ? au.Faellig_am : (kommend[0] ? kommend[0].Datum : ''), 'date') +
          auswahlFeld('Gehört zu (optional)', 'Abend_ID', [['', '–']].concat(kommend.map((a) => [a.ID, 'Übung ' + wochentag(a.Datum) + ' ' + kurz(a.Datum) + (a.Thema ? ' · ' + a.Thema : '')])), au ? au.Abend_ID : (m.bereich === 'uebung' && kommend[0] ? kommend[0].ID : '')) +
          '<label class="feld">Notiz (optional)<textarea name="Beschreibung">' + esc(au ? au.Beschreibung : '') + '</textarea></label>' +
          (au ? '<div class="klein">Angelegt von ' + esc(nutzerName(au.Von_Nutzer)) + (au.Angelegt_am ? ' am ' + lang(au.Angelegt_am) : '') + '</div>' : '') +
          '<button class="knopf haupt breit" type="submit">' + (au ? 'Speichern' : 'Aufgabe zuweisen') + '</button>' +
          (au ? '<button class="knopf breit" type="button" data-act="aufgabe-erledigt" data-id="' + au.ID + '" data-zu="1">' + (au.Erledigt_am ? 'Wieder öffnen' : 'Als erledigt markieren') + '</button><button class="dezent loeschen-link" type="button" data-act="aufgabe-loeschen" data-id="' + au.ID + '">Aufgabe löschen</button>' : '') + '</form>');
      }
      case 'termin': {
        const t = m.id ? termin(m.id) : { Art: 'Block 1', Ort: 'Bildungszentrum Graz, Hergottwiesgasse 281, 8055 Graz' };
        const n = m.id ? d.Zuteilungen.filter((z) => z.Termin_ID === m.id && ['verschoben', 'verpasst'].indexOf(z.Ergebnis) < 0).length : 0;
        return fenster(m.id ? 'Termin bearbeiten' : 'Neuer Termin', '<form data-form="termin" style="display:flex;flex-direction:column;gap:0.75rem">' + auswahlFeld('Art', 'Art', ARTEN, t.Art) + feld('Variante (z. B. Frühjahrs-Kurs)', 'Variante', t.Variante) +
          '<div class="felder2">' + feld('Beginn', 'Beginn', t.Beginn, 'date', 'required') + feld('Ende', 'Ende', t.Ende, 'date') + '</div>' + feld('Anmeldeschluss', 'Anmeldeschluss', t.Anmeldeschluss, 'date', m.id ? '' : 'required') +
          feld('Ort', 'Ort', t.Ort) + feld('Bemerkung (optional)', 'Bemerkung', t.Bemerkung) +
          (n ? '<div class="hinweis-box">' + n + ' Person' + (n > 1 ? 'en sind' : ' ist') + ' diesem Termin zugeteilt. Änderungen gelten für alle, Fristen werden neu berechnet.</div>' : '') +
          '<button class="knopf haupt breit" type="submit">Speichern</button>' +
          (m.id ? '<button class="dezent loeschen-link" type="button" data-act="termin-entfernen" data-id="' + esc(m.id) + '">Aus dem Katalog entfernen</button>' : '') + '</form>');
      }
      case 'zusagen': return fensterZusagen(m);
      case 'erl-datum': {
        const e = d.Erledigungen.find((x) => x.ID === m.eid);
        const an = e && d.Anforderungen.find((x) => x.ID === e.Anforderung_ID);
        return fenster('Erledigt am', '<form data-form="erl-datum" style="display:flex;flex-direction:column;gap:0.75rem"><p style="margin:0">' + esc((an ? an.Name : '') + ' · ' + (e ? name(person(e.Person_ID)) : '')) + '</p>' + feld('Datum', 'datum', e ? e.Erledigt_am : heute(), 'date', 'required max="' + heute() + '"') + '<button class="knopf haupt breit" type="submit">Speichern</button></form>');
      }
      case 'neue-aufgaben': return fenster(m.liste.length === 1 ? 'Neue Aufgabe für dich' : m.liste.length + ' neue Aufgaben für dich',
        m.liste.map((a) => '<div class="karte"><div class="fett">' + esc(a.Titel) + '</div><div class="klein">von ' + esc(nutzerName(a.Von_Nutzer)) + (a.Faellig_am ? ' · bis ' + esc(wochentag(a.Faellig_am) + ' ' + lang(a.Faellig_am)) : '') +
          (a.Abend_ID && S.idx.abend[a.Abend_ID] ? ' · zur Übung ' + kurz(S.idx.abend[a.Abend_ID].Datum) : '') + '</div>' + (a.Beschreibung ? '<div class="klein" style="color:#3D3D3D">' + esc(a.Beschreibung) + '</div>' : '') + '</div>').join('') +
        '<div class="knopfreihe"><button class="knopf haupt" data-act="zu-aufgaben">Zu den Aufgaben</button><button class="knopf" data-act="fenster-zu">OK</button></div>');
      case 'vorlage': {
        const st = VORLAGEN_STANDARD.find((x) => x[1] === m.anlass);
        const v = d.Vorlagen.find((x) => x.Anlass === m.anlass);
        return fenster(m.anlass, '<form data-form="vorlage" style="display:flex;flex-direction:column;gap:0.75rem"><label class="feld">Text<textarea name="Text" id="vorlage-text" style="min-height:9rem">' + esc(v ? v.Text : st[2]) + '</textarea></label>' +
          bausteine(PLATZHALTER[m.anlass] || []) +
          '<button class="knopf haupt breit" type="submit">Speichern</button><button class="dezent" type="button" data-act="vorlage-standard">Standardtext wiederherstellen</button></form>');
      }
      case 'vorlage-eigen': {
        const v = m.id ? d.Vorlagen.find((x) => x.ID === m.id) : null;
        const kat = m.kat || (v && v.Kategorie) || 'person';
        const text = m.text !== undefined ? m.text : v ? String(v.Text) : '';
        return fenster(v ? 'Eigene Vorlage' : 'Neue Vorlage', '<form data-form="vorlage-eigen" style="display:flex;flex-direction:column;gap:0.75rem">' +
          '<label class="feld">Wofür ist die Vorlage?<select data-wahl="vorlage-kat" name="Kategorie">' + Object.keys(VORLAGEN_KAT).map((k) => '<option value="' + k + '"' + (k === kat ? ' selected' : '') + '>' + esc(VORLAGEN_KAT[k].name) + '</option>').join('') + '</select></label>' +
          '<div class="klein">Wird angeboten ' + esc(VORLAGEN_KAT[kat].wo) + '.</div>' +
          feld('Name der Vorlage', 'Anlass', m.anlass !== undefined ? m.anlass : v ? v.Anlass : '', 'text', 'required maxlength="40" placeholder="z. B. Glückwunsch zur Prüfung"') +
          '<label class="feld">Text<textarea name="Text" id="vorlage-text" style="min-height:9rem" placeholder="Hallo {Vorname}, …">' + esc(text) + '</textarea></label>' + bausteine(VORLAGEN_KAT[kat].platz) +
          '<button class="knopf haupt breit" type="submit">Speichern</button>' + (v ? '<button class="dezent loeschen-link" type="button" data-act="vorlage-loeschen" data-id="' + esc(v.ID) + '">Vorlage löschen</button>' : '') + '</form>');
      }
      case 'stunden-gemeinsam': {
        const wer = stundenPersonen(m.monat);
        return fenster('Stunden gemeinsam versenden', '<form data-form="stunden-gemeinsam" style="display:flex;flex-direction:column;gap:0.75rem"><div>Ein PDF für ' + esc(MONATE[+m.monat.slice(5) - 1]) + ' mit allen gewählten Personen. Danach werden alle als übermittelt markiert.</div>' +
          '<div class="feld">Wer kommt ins PDF?<div class="auswahl">' + wer.map((x) => '<label class="chip" style="display:inline-flex;align-items:center;gap:0.4rem"><input type="checkbox" name="wer" value="' + x.id + '" ' + (x.offen ? 'checked' : '') + ' style="accent-color:#C8001A">' + esc(nutzerName(x.id)) + ' · ' + stundenText(x.summe) + (x.offen ? '' : ' ✓') + '</label>').join('') + '</div></div>' +
          '<button class="knopf haupt breit" type="submit">PDF erstellen und teilen</button></form>');
      }
      case 'qr': return fensterQr(m);
      case 'teilen': return fenster(m.titel, '<label class="feld">Text<textarea id="teilen-text" style="min-height:10rem">' + esc(m.text) + '</textarea></label><div class="knopfreihe"><button class="knopf haupt" data-act="teilen-wa">WhatsApp</button><button class="knopf" data-act="teilen-system">Teilen …</button></div>');
      case 'versendet': return fenster('Versendet?', '<p style="margin:0">Wurde „' + esc(m.titel) + '“ versendet? Dann vermerke ich das, damit keine Erinnerung mehr kommt.</p><div class="knopfreihe"><button class="knopf haupt" data-act="versendet-ja">Ja, versendet</button><button class="knopf" data-act="fenster-zu">Noch nicht</button></div>');
      case 'team-da': {
        const a = S.idx.abend[m.id]; if (!a) return '';
        const leit = kursleiterIds(a);
        const andere = String(a.Team || '').split(',').filter((id) => id && leit.indexOf(id) < 0);
        const box = 'style="width:1.4rem;height:1.4rem;accent-color:#C8001A;flex:none"';
        return fenster('Übung abschließen', '<form data-form="team-da" style="display:flex;flex-direction:column;gap:0.75rem"><div class="fett">Wer vom Team war wirklich da?</div><div class="klein">Kommt so auf die Anwesenheitsliste und zählt für die Stunden.</div>' +
          '<div class="karte" style="gap:0.25rem">' + leit.map((id) => '<label class="zeile" style="min-height:2.75rem"><input type="checkbox" checked disabled ' + box + '><span class="wachsen fett">' + esc(nutzerName(id)) + '</span>' + pill('open', 'Kursleiter') + '</label>').join('') +
          andere.map((id) => '<label class="zeile" style="min-height:2.75rem;font-weight:600"><input type="checkbox" name="team" value="' + esc(id) + '" checked ' + box + '><span class="wachsen">' + esc(nutzerName(id)) + '</span></label>').join('') + '</div>' +
          '<button class="knopf haupt breit" type="submit">Abschließen</button></form>');
      }
      case 'jetzt-pdf': return fenster('Übung abgeschlossen', '<p style="margin:0">Soll die Anwesenheitsliste gleich als PDF verschickt werden?</p><div class="knopfreihe"><button class="knopf haupt" data-act="pdf-abend" data-id="' + esc(m.id) + '">PDF teilen</button><button class="knopf" data-act="fenster-zu">Später</button></div>');
      case 'abwesenheit': {
        const p = person(m.id);
        return fenster('Abwesenheit · ' + p.Vorname, '<form data-form="abwesenheit" style="display:flex;flex-direction:column;gap:0.75rem"><div class="felder2">' + feld('von', 'Abwesend_von', p.Abwesend_von, 'date', 'required') + feld('bis', 'Abwesend_bis', p.Abwesend_bis, 'date', 'required') + '</div>' +
          feld('Grund (z. B. Prüfungszeit, Urlaub)', 'Abwesend_Grund', p.Abwesend_Grund) + '<div class="klein">In dieser Zeit pausieren alle Erinnerungen für ' + esc(p.Vorname) + '.</div><button class="knopf haupt breit" type="submit">Speichern</button>' +
          (p.Abwesend_von ? '<button class="dezent loeschen-link" type="button" data-act="abw-entfernen" data-id="' + p.ID + '">Abwesenheit entfernen</button>' : '') + '</form>');
      }
      case 'nutzer-name': {
        const n = S.idx.nutzer[m.id]; const i = String(n.Name).indexOf(' ');
        return fenster('Name ändern', '<form data-form="nutzer-name" style="display:flex;flex-direction:column;gap:0.75rem"><div class="felder2">' + feld('Vorname', 'vorname', i > 0 ? n.Name.slice(0, i) : n.Name, 'text', 'required') + feld('Nachname', 'nachname', i > 0 ? n.Name.slice(i + 1) : '', 'text', 'required') + '</div>' +
          '<div class="klein">Der neue Name erscheint überall, auch als Kursleiter bei bisherigen Übungen.</div><button class="knopf haupt breit" type="submit">Speichern</button></form>');
      }
      case 'warteschlange': {
        const q = S.queue, gruppe = {};
        q.forEach((o) => { const b = BLATT_TEXT[o.blatt || 'Anwesenheiten'] || o.blatt; gruppe[b] = (gruppe[b] || 0) + 1; });
        return fenster(S.online ? 'Abgleich' : 'Offline', '<p style="margin:0">' + (!q.length ? 'Alles ist gesendet. Zuletzt abgeglichen: ' + esc(S.letzterSync ? zeitstempel(S.letzterSync) : '–') + '.' : S.online ? q.length + ' Änderung' + (q.length > 1 ? 'en werden' : ' wird') + ' gerade gesendet.' : 'Kein Internet. ' + q.length + ' Änderung' + (q.length > 1 ? 'en sind' : ' ist') + ' sicher am Handy gespeichert und ' + (q.length > 1 ? 'werden' : 'wird') + ' automatisch gesendet, sobald wieder Internet da ist.') + '</p>' +
          (q.length ? '<ul style="margin:0;padding-left:1.2rem">' + Object.keys(gruppe).map((k) => '<li>' + esc(k) + ': ' + gruppe[k] + '</li>').join('') + '</ul>' : '') + (S.syncFehler ? '<div class="hinweis-box" style="background:#FCE4E4;color:#7A1018">Fehler: ' + esc(S.syncFehler) + '</div>' : '') +
          '<div class="knopfreihe"><button class="knopf haupt" data-act="abgleich-zu">Jetzt abgleichen</button><button class="knopf" data-act="fenster-zu">OK</button></div>');
      }
      case 'einfuehrung': {
        const r = S.auth.ich.Rolle, punkte = EINFUEHRUNG[r] || EINFUEHRUNG.Admin;
        return fenster('Willkommen, ' + String(S.auth.ich.Name).split(' ')[0], '<p style="margin:0">Du bist <b>' + esc(r) + '</b>. Das kannst du hier tun:</p><ol class="einf">' + punkte.map((p) => '<li><b>' + esc(p[0]) + '</b><br>' + esc(p[1]) + '</li>').join('') + '</ol>' +
          '<div class="klein">Hilfe gibt es immer über das <b>?</b> oben rechts. Diese Einführung findest du wieder unter „Mehr“ → „Mein Gerät“.</div><button class="knopf haupt breit" data-act="fenster-zu">Los geht\'s</button>');
      }
      case 'nutzer-rolle': {
        const n = S.idx.nutzer[m.id];
        return fenster('Rolle ändern', '<p style="margin:0">' + esc(n.Name) + ' ist derzeit <b>' + esc(n.Rolle) + '</b>.</p><form data-form="nutzer-rolle" style="display:flex;flex-direction:column;gap:0.75rem">' + rolleWahl(n.Rolle) +
          '<div class="klein">Gilt sofort auf allen Geräten dieser Person (beim nächsten Abgleich).</div><button class="knopf haupt breit" type="submit">Speichern</button></form>');
      }
      case 'nutzer-neu': {
        return fenster('Neuer Nutzer', '<form data-form="nutzer-neu" style="display:flex;flex-direction:column;gap:0.75rem">' + '<div class="felder2">' + feld('Vorname', 'vorname', '', 'text', 'required') + feld('Nachname', 'nachname', '', 'text', 'required') + '</div>' + rolleWahl('Übungsleiter') + '<button class="knopf haupt breit" type="submit">Einladung erstellen</button></form>');
      }
      default: return '';
    }
  }

  // ── Hilfe ───────────────────────────────────────────────────
  const HILFE = {
    allgemein: [['Die Bereiche', 'Unten wechselst du zwischen Aktuell (was ansteht), Volontäre (alle Personen), Übung (Übungen mit Anwesenheit), Stunden (Zusatz-Tätigkeiten), Aufgaben (im Team) und Mehr. Unter Mehr findest du Einstellungen, Auswertungen (Bericht, Historie, Verlauf), Vorlagen, Terminkatalog und Hilfe.'],
      ['Ohne Internet', 'Alles, was du einträgst, wird sofort am Handy gespeichert. Der Punkt oben zeigt, ob noch Änderungen auf den Abgleich warten. Sobald Netz da ist, geht alles automatisch raus.'],
      ['Mehrere gleichzeitig', 'Ihr könnt zu zweit oder zu dritt gleichzeitig eintragen. Die App gleicht etwa alle 30 Sekunden ab, während einer laufenden Übung alle 15 Sekunden. Ändern zwei Personen dieselbe Zeile, bleiben beide Änderungen. Nur wenn jemand genau dasselbe Feld inzwischen geändert hat, bleibt der neuere Wert – deine Änderung steht dann im Verlauf als „nicht übernommen“.'],
      ['Hinweise', 'Das kleine „i“ neben einer Überschrift erklärt kurz, was dort passiert.']],
    aktuell: [['Praktikanten bei der FWKO', 'Unter „Interessenten“: neu aus dem Erstgespräch, freigegeben für Dienste, alles da aber noch nicht weitergeleitet, weitergeleitet aber noch nicht in der Community, seit 3 Wochen unverändert, Rückfragen beim Beenden. Mit „FWKO erinnern“ oder „Aufgenommen ✓“ direkt erledigen. „Neu aus dem Erstgespräch“ steht nur 24 Stunden da; „Gesehen ✓“ blendet ihn für dich gleich aus (auf diesem Handy, mit „Rückgängig“).'], ['Übung morgen', 'Am Vortag steht die Übung oben mit „Erinnerung schicken“. Nach dem Verschicken (WhatsApp oder Teilen) wird die Karte grün und zeigt, wer wann verschickt hat. Sie bleibt bis Mitternacht stehen.'], ['Zähler', 'Oben siehst du, wie viel überfällig, diese Woche oder später fällig ist. Antippen zeigt nur diese Punkte, nochmal antippen zeigt wieder alle.'], ['Bereich und Sortierung', 'Mit den zwei Auswahllisten zeigst du nur einen Bereich oder sortierst nach Dringlichkeit, Datum oder Person. „Dringlichkeit“ heißt: DSGVO/KI vor Kursen und Prüfung vor Uniform. Deine Auswahl bleibt gespeichert.'], ['Erledigen', 'Mit den Knöpfen erledigst du einen Punkt direkt, z. B. „Angemeldet ✓“ oder „WhatsApp“ zum Erinnern.'], ['Demnächst', 'Nächste Übungen, Kursbeginne und Abwesenheiten. Lässt sich auf- und zuklappen.']],
    volontaere: [['Nach Kurs-Terminen', 'Unter „Sortieren“ ganz oben: „Nach Kurs-Terminen“ gruppiert die Liste nach kommenden Kursen, Übungstagen und Prüfungen. Je Termin steht, wie viele schon angemeldet sind; grün „angemeldet ✓“, gelb „nicht angemeldet“. Der nächste Termin ist gelb hervorgehoben. Wer keinem kommenden Termin zugeteilt ist, steht unter „Ohne Termin“. Jeder Termin lässt sich auf- und zuklappen (rechts die Anzahl). Die anderen Filter gelten weiter, innerhalb der Gruppen wird nach Dringlichkeit sortiert.'], ['Sortieren', 'Die Auswahlliste unter den Filtern sortiert nach Dringlichkeit (DSGVO/KI vor Kursen vor Uniform), Vor- oder Nachname, Fortschritt, Eintritt in die Community oder Anwesenheit. Die Auswahl bleibt gespeichert.'], ['Filter', '„In Ausbildung“ und „Interessenten“ sind Schalter. Ist keiner aktiv, siehst du alle. „Offene Punkte“ zeigt nur Personen mit fälligen Fristen.'], ['Fortschritt', 'Der Balken zeigt, wie viele Punkte erledigt sind. Darunter steht der wichtigste offene Punkt.'], ['Ampel', '✓ erledigt, ! bald fällig, ✕ überfällig oder fehlt, – noch nicht dran.']],
    person: [['Stand bei der FWKO', 'Bei Praktikanten aus der FWKO-App: Foto antippen vergrößert es. Schließen mit „× Schließen“ darunter oder durch Antippen irgendwo. Darunter, was die Freiwilligenkoordination eingetragen hat (nur ansehen). „FWKO erinnern“ schickt der FWKO eine WhatsApp mit fertigem Text. Rückfrage „Auch hier ausscheiden?“: Ja oder Nein, bleibt.'], ['Haken', 'Tippe ein Kästchen an, um einen Punkt als erledigt zu markieren. Nochmal tippen macht ihn wieder offen.'], ['Termine', '„Termin zuweisen“ wählt einen Termin aus dem Katalog. Darunter schaltest du den Status um: Offen, Angemeldet, Teilgenommen (bei der Prüfung Bestanden oder Nicht bestanden). Ein falscher Tipp lässt sich jederzeit ändern oder mit „Rückgängig“ zurücknehmen. Nach dem Anmeldeschluss fragt die App, ob sich die Person rechtzeitig angemeldet hat oder ob es eine Nachmeldung ist; beides lässt sich beim Antippen der Termin-Zeile ändern. „Anderer Termin“ ersetzt einen verpassten oder verschobenen Termin. Bei nicht bestandener Prüfung folgt WH1, dann WH2 (höchstens 3 Antritte).'], ['Kurs schon gemacht (nur Admin)', 'Hatte jemand einen Kurs schon, bevor er in der App war: im Fenster „Termin zuweisen“ unten „Vergangene Termine anzeigen“ antippen, den Termin wählen und angeben, wie es ausgegangen ist (z. B. Teilgenommen). Der Termin muss im Terminkatalog stehen – dort lässt er sich auch mit vergangenem Datum anlegen. Es kommt keine Erinnerung dazu.'], ['Plan schicken', 'Schickt alle zugeteilten Termine mit Anmeldeschluss per WhatsApp.'], ['FWKO', 'Bei Personen aus der FWKO-App sind die Interessenten-Haken nur zum Ansehen. Die FWKO setzt sie und leitet an die Bezirksstelle weiter.'], ['Status', '„In Community aufgenommen“ macht aus einem Interessenten einen Volontär in Ausbildung. „Abschließen“ und „Ausscheiden“ verschieben die Person in die Historie.'], ['Abwesenheit', 'Unter „Bearbeiten“ trägst du eine Abwesenheit ein. Solange pausieren Erinnerungen.']],
    anwesenheit: [['Anwesenheitsverlauf', 'Zeigt, wer bei den letzten 10 Übungen da war, die Quote seit Eintritt und ob die Anwesenheit steigt oder fällt. Mit dem Knopf unten exportierst du alle Übungen als Tabelle.']],
    abend: [['Gruppen nach Zusage', 'Die Namen stehen in „Zugesagt“, „Keine Antwort“ und „Abgesagt“ (aus dem Zusage-Link). Antippen öffnet oder schließt eine Gruppe, rechts steht die Anzahl.'], ['Anwesenheitsliste', 'Das PDF listet zuerst den Kursleiter, dann das Team der Übung, dann die Volontäre mit Unterschrift. Testeinträge stehen nicht drin. Beim Abschließen wird es in Drive abgelegt; die einzelnen Unterschrift-Bilder werden in der Nacht gelöscht, das PDF bleibt.'], ['Übung anlegen', 'Mit „+ Übung“ legst du Datum, Zeit, Thema und Kursleiter fest. „Themenplan teilen“ schickt die nächsten Übungen als Text in die Gruppe.'],
      ['Einladung', '„Einladung“ erstellt einen Text mit Zu-/Absage-Link für die WhatsApp-Community. Jeder wählt seinen Namen und bestätigt mit den letzten 3 Ziffern der Handynummer. Antworten siehst du im selben Fenster, Offene erinnerst du einzeln. Am Vortag erinnert dich „Aktuell“.'],
      ['QR-Code', 'Bei der Übung zeigst du den QR-Code. Volontäre scannen ihn, wählen ihren Namen, bestätigen mit den letzten 3 Handyziffern und unterschreiben am eigenen Handy. Du bestätigst sie danach in der Liste. Der Code gilt ab 1 Stunde vor Beginn bis 1 Stunde nach Ende.'],
      ['PDF', 'Nach dem Abschließen erstellt „PDF teilen“ die Anwesenheitsliste mit Unterschriften. Über „Teilen“ wählst du Outlook. Danach vermerkst du „versendet“.'], ['Anwesenheit', 'Tippe an, wer da ist. Danach unterschreibt die Person mit dem Finger auf deinem Handy. Erst wenn alle unterschrieben haben, lässt sich die Übung abschließen. Dabei fragt die App, wer vom Team wirklich da war.'], ['Vergangen', 'Unter „Vergangen“ stehen alle früheren Übungen: auf- und zuklappbar, mit Jahresfilter und „Weitere anzeigen“. Antippen öffnet die Übung, auch eine abgeschlossene.'], ['Abweichende Zeit', 'Das Uhr-Symbol neben einer Person setzt eine andere Zeit, z. B. wenn jemand später kam.']],
    statistik: [['Statistik', 'Wähle oben Jahr und Person. Die Kennzahlen zeigen Summe, Durchschnitt pro Monat, Anzahl Tätigkeiten und den Anteil gemeinsamer Tätigkeiten, dazu der Vergleich zum Vorjahr im gleichen Zeitraum.'], ['Diagramme', 'Balken und Linien antippen zeigt die genauen Werte. Gemeinsame Tätigkeiten zählen für jede beteiligte Person. Unter „Als Tabelle“ stehen alle Werte pro Monat.']],
    vorlagen: [['Vorlagen', 'Tippe eine Vorlage an, um den Text zu ändern. Wörter in geschweiften Klammern wie {Vorname} werden beim Senden ersetzt. „Standardtext wiederherstellen“ holt den ursprünglichen Text zurück.'], ['Eigene Vorlagen', '„+ Vorlage“: zuerst wählen, wofür sie ist (Erinnerung an eine Person oder Nachricht zur Übung). Dann werden die passenden Textbausteine angeboten. Eigene Vorlagen erscheinen beim Erinnern bzw. bei der Einladung in der Auswahl „Vorlage“.']],
    stunden: [['Übungen', 'Übungen stehen nur zur Info (grau) und nicht im PDF: Sie sind über die Anwesenheitsliste der Übung schon gebucht. Die große Zahl sind die Zusatz-Tätigkeiten, die übermittelt werden. Klein darunter steht „gesamt“: Zusatz-Tätigkeiten und Übungen zusammen, nur zum Überblick. „Liste nicht versendet“ erinnert daran, die Anwesenheitsliste zu verschicken.'], ['Gemeinsam', '„Gemeinsam als ein PDF versenden“ fasst die Stunden mehrerer Personen eines Monats in einem PDF zusammen. Danach sind alle gewählten Personen als übermittelt markiert.'], ['PDF', '„PDF“ erstellt die Monatsliste der Zusatz-Tätigkeiten einer Person zum Teilen über Outlook. Danach vermerkst du „übermittelt“. Der Haken daneben markiert ohne PDF.'], ['Eintragen', 'Mit „+ Tätigkeit“ trägst du Datum, Zeit und was gemacht wurde ein. Gemeinsame Tätigkeiten: einfach mehrere Personen anhaken.'], ['Übermittelt', 'Sobald die Stunden eines Monats an die Kollegin geschickt sind, tippe bei der Person auf „Übermittelt“. Das geht auch für andere, z. B. du für Doris.']],
    aufgaben: [['Aufgaben im Team', 'Jeder kann jedem eine Aufgabe zuweisen, auch sich selbst. Die Zahl am Symbol unten zeigt deine offenen Aufgaben. Die Zähler oben wechseln zwischen „für mich“, „vergeben“, „alle offen“ und „erledigt“.'], ['Neue Aufgaben', 'Hat dir seit dem letzten Öffnen jemand eine Aufgabe zugewiesen, zeigt die App beim Start kurz, was und von wem.'], ['Bearbeiten', 'Tippe auf den Text einer Aufgabe, um sie zu ändern oder neu zu verteilen. Das Kästchen links hakt sie ab.']],
    historie: [['Historie', 'Alle Abgeschlossenen und Ausgeschiedenen, nach Jahr gefiltert. Der Filter „mit Wiederholung“ zeigt, wer WH1 oder WH2 hatte.']],
    verlauf: [['Verlauf', 'Jede Änderung wird mit Zeit und Person gespeichert und nie gelöscht. Mit „Zurücksetzen“ machst du eine Feldänderung rückgängig, das wird ebenfalls vermerkt.']],
    termine: [['Terminkatalog', 'Kurse, Übungstage und Prüfungen mit fixem Anmeldeschluss. Aus diesem Katalog werden Termine den Volontären zugeteilt.'], ['Bearbeiten', 'Tippe einen Termin an, um Datum, Anmeldeschluss oder Ort zu ändern. Die Änderung gilt für alle zugeteilten Personen. „Aus dem Katalog entfernen“ blendet ihn aus, bestehende Zuteilungen bleiben.']],
    nutzer: [['Einladen', 'Für eine neue Person oder ein neues Handy erstellst du eine Einladung. Der Link gilt 48 Stunden und nur einmal. Die Person öffnet ihn am Handy und legt eine PIN fest.'], ['Sperren', 'Ein verlorenes Handy oder jemand, der das Team verlässt: „Sperren“ trennt sofort alle Geräte dieser Person.'], ['Löschen', '„Nutzer löschen“ entfernt das Konto ganz. Hat die Person schon Stunden oder Aufgaben, bleibt ihr Name in Nachweisen und Statistik erhalten; zur Auswahl steht sie nirgends mehr.']],
    dokumente: [['Dokumente', 'Die Gruppen sind die Ordner in Google Drive unter „Dokumente“, Untergruppen die Ordner darin. Tippe auf eine Gruppe, um sie auf- oder zuzuklappen – das Handy merkt sich das. Die Zahl zeigt, wie viele Dokumente drin sind (mit Untergruppen).'], ['Ansehen und senden', 'Zeile antippen zeigt das PDF in der App. Der Pfeil rechts gibt es über WhatsApp, E-Mail usw. weiter. Einmal geöffnete Dokumente gehen auch offline.'], ['Austauschen und neue Gruppen', 'Der Admin legt die PDF in Google Drive unter „Dokumente“ in einen Ordner. Ein neuer Ordner wird zur neuen Gruppe, ein Ordner darin zur Untergruppe – nach „Liste aktualisieren“ ist er da. Reihenfolge alphabetisch; eine Nummer vorne („1 Vorlagen“) legt sie fest und wird nicht angezeigt. Nur PDFs werden angezeigt, leere Ordner erst mit einer PDF.']],
    mehr: [['Anleitung', 'Unter „Anleitung der App“ steht jede Funktion Schritt für Schritt, mit Suche.'], ['Benachrichtigungen', 'Einschalten gilt für dieses Gerät. Jeden Morgen kommt eine Zusammenfassung, wenn etwas ansteht: Fristen, Anmeldeschlüsse, Ergebnisse, Übung morgen/heute, nicht versendete Listen und Stunden am Monatsanfang. Neue Aufgaben für dich kommen sofort. Auf dem iPhone muss die App dafür über „Zum Home-Bildschirm“ installiert sein.'], ['Schriftgröße', 'Wenn dir die Schrift zu klein ist, stell hier „Groß“ oder „Sehr groß“ ein.'], ['PIN ändern', 'Aktuelle PIN eingeben, dann die neue zweimal. Gilt nur auf diesem Handy.'], ['Abmelden', 'Löscht die App-Daten auf diesem Handy. Danach brauchst du eine neue Einladung.']],
  };
  // Welches Kapitel der App-Anleitung gehört zu welchem Bereich
  const HILFE_KAPITEL = { bericht: 'Mehr', allgemein: 'Erste Schritte', aktuell: 'Aktuell', volontaere: 'Volontäre', person: 'Volontäre', historie: 'Volontäre', abend: 'Übung', anwesenheit: 'Übung',
    stunden: 'Stunden', statistik: 'Stunden', aufgaben: 'Aufgaben', mehr: 'Mehr', termine: 'Mehr', nutzer: 'Mehr', verlauf: 'Mehr', vorlagen: 'Mehr', dokumente: 'Mehr' };
  function hilfeHtml(bereich) {
    const m = S.modal || {};
    let k = m.kapitel !== undefined ? m.kapitel : ANLEITUNG.findIndex((x) => x[0] === (HILFE_KAPITEL[bereich] || 'Erste Schritte'));
    if (k < 0) k = 0;
    const kap = ANLEITUNG[k];
    const eigen = m.kapitel === undefined && HILFE[bereich] && ['person', 'historie', 'anwesenheit', 'statistik', 'termine', 'nutzer', 'verlauf', 'vorlagen', 'dokumente'].indexOf(bereich) >= 0 ? HILFE[bereich] : [];
    return (eigen.length ? '<div class="abschnitt" style="margin-top:0">Diese Seite</div>' + eigen.map((t) => '<div class="karte"><div class="fett">' + esc(t[0]) + '</div><div>' + esc(t[1]) + '</div></div>').join('') : '') +
      '<div class="abschnitt"' + (eigen.length ? '' : ' style="margin-top:0"') + '>Anleitung · ' + esc(kap[0]) + '</div><div class="karte" style="gap:0;padding:0">' + kap[1].map((p) => '<div class="anl-punkt" style="padding-top:0.8rem"><div class="fett">' + esc(p[0]) + '</div><div>' + esc(p[1]) + '</div></div>').join('') + '</div>' +
      '<div class="klein">Weitere Kapitel:</div><div class="auswahl">' + ANLEITUNG.map((x, i) => (i === k ? '' : '<button class="chip" data-act="hilfe-kapitel" data-k="' + i + '">' + esc(x[0]) + '</button>')).join('') + '</div>' +
      '<div class="knopfreihe"><a class="knopf" href="#/anleitung">Ganze Anleitung</a><button class="knopf haupt" data-act="fenster-zu">Schließen</button></div><div class="klein" style="text-align:center">Version ' + APP_VERSION + '</div>';
  }

  // Aufgaben, die mir seit dem letzten Start zugewiesen wurden
  function neueAufgabenPruefen() {
    if (!S.auth || S.pub) return;
    const mein = meineAufgaben().filter((a) => a.Von_Nutzer !== S.auth.ich.ID);
    const gesehen = lade('volo.aufg.gesehen', null);
    const neu = gesehen ? mein.filter((a) => gesehen.indexOf(a.ID) < 0) : mein;
    speichere('volo.aufg.gesehen', Array.from(new Set((gesehen || []).concat(mein.map((a) => a.ID)))).slice(-300));
    if (!neu.length) return;
    if (S.modal) { S.aufgWartend = neu; return; }
    S.modal = { typ: 'neue-aufgaben', liste: neu }; render();
  }
  function neuInVersion() {
    const einfKey = 'volo.einf.' + (S.auth && S.auth.ich.ID);
    if (S.auth && S.einfZeigen && !lade(einfKey, false)) { S.einfZeigen = false; speichere(einfKey, true); speichere(LS.version, APP_VERSION); S.modal = { typ: 'einfuehrung' }; render(); }
    else if (lade(LS.version, '') !== APP_VERSION) { speichere(einfKey, true); speichere(LS.version, APP_VERSION); S.modal = { typ: 'neu' }; render(); }
  }

  // ── Unterschrift zeichnen ───────────────────────────────────
  function nachRender() {
    const c = document.getElementById('sig');
    if (c && !c._bereit) {
      c._bereit = true;
      const ctx = c.getContext('2d');
      ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#1A1A1A';
      let zeichnet = false;
      const pos = (e) => { const r = c.getBoundingClientRect(); return { x: (e.clientX - r.left) * c.width / r.width, y: (e.clientY - r.top) * c.height / r.height }; };
      c.addEventListener('pointerdown', (e) => { zeichnet = true; c.setPointerCapture(e.pointerId); const p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); });
      c.addEventListener('pointermove', (e) => {
        if (!zeichnet) return;
        const p = pos(e); ctx.lineTo(p.x, p.y); ctx.stroke();
        c._gezeichnet = true;
        const ok = document.getElementById('sig-ok'); if (ok) ok.disabled = false;
        const hw = document.getElementById('sig-hinweis'); if (hw) hw.style.display = 'none';
      });
      const ende = () => { zeichnet = false; };
      c.addEventListener('pointerup', ende); c.addEventListener('pointercancel', ende);
    }
    const s = document.getElementById('suche');
    if (s && S._sucheFokus) { s.focus(); s.setSelectionRange(s.value.length, s.value.length); }
  }
  function signaturDaten(c) {
    // auf weißen Hintergrund verkleinern, damit die Datei klein bleibt
    const z = document.createElement('canvas'); z.width = 420; z.height = 180;
    const ctx = z.getContext('2d'); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, z.width, z.height); ctx.drawImage(c, 0, 0, z.width, z.height);
    return z.toDataURL('image/png');
  }

  // ── Stufe 3: Zusagen, QR, Teilen, PDF, Verlauf ──────────────
  function zusageZahlen(abendId) {
    const aktiv = {}; aktivePersonen().forEach((p) => { aktiv[p.ID] = true; });
    let ja = 0, nein = 0;
    D().Zusagen.forEach((z) => { if (z.Abend_ID === abendId && aktiv[z.Person_ID]) { if (z.Antwort === 'ja') ja++; else if (z.Antwort === 'nein') nein++; } });
    return { ja: ja, nein: nein, offen: Object.keys(aktiv).length - ja - nein };
  }
  function zusageVon(abendId, pid) { return S.idx.zusage[abendId + '|' + pid]; }
  function zusageMarke(abendId, pid, w) {
    if (w) return '';
    const z = zusageVon(abendId, pid);
    if (!z) return '';
    return z.Antwort === 'ja' ? ' · <b class="t-ok">hat zugesagt</b>' : ' · <b class="t-miss">hat abgesagt</b>';
  }
  function zeitPlus(hhmm, min) { const m = minuten(hhmm); if (m === null) return ''; const t = (m + min + 1440) % 1440; return pad(Math.floor(t / 60)) + ':' + pad(t % 60); }
  function abendText(a) { return wochentag(a.Datum) + ' ' + kurz(a.Datum) + ', ' + (a.Von || '') + (a.Bis ? '–' + a.Bis : '') + ' Uhr'; }
  function basisLink() { return location.origin + location.pathname; }

  async function linkHolen(id, art) {
    const a = S.idx.abend[id];
    const tok = a && (art === 'qr' ? a.QR_Token : a.Zusage_Token);
    const kurzz = art === 'qr' ? 'c' : 'z';
    if (tok) return basisLink() + '#' + kurzz + '=' + tok;
    if (!navigator.onLine) throw new Error('Für den Link braucht es einmal Internet.');
    if (S.queue.some((o) => o.row && o.row.ID === id)) await abgleich();
    const r = await api({ action: 'abend_link', key: S.auth.key, abendId: id, art: art });
    if (!r.ok) throw new Error(r.fehler);
    if (S.server) { const sa = (S.server.Uebungsabende || []).find((x) => x.ID === id); if (sa) { sa[art === 'qr' ? 'QR_Token' : 'Zusage_Token'] = r.token; speichere(LS.server, S.server); aufbauen(); } }
    return basisLink() + '#' + kurzz + '=' + r.token;
  }
  function linkInsFenster(typ, id, art) {
    linkHolen(id, art).then((l) => { if (S.modal && S.modal.typ === typ && S.modal.id === id) { S.modal.link = l; S.modal.fehler = ''; render(); } })
      .catch((e) => { if (S.modal && S.modal.typ === typ) { S.modal.fehler = e.message; render(); } });
  }

  function abendWerte(a, link) { return { Datum: wochentag(a.Datum) + ' ' + kurz(a.Datum), Zeit: (a.Von || '') + (a.Bis ? '–' + a.Bis : ''), Thema: a.Thema || '', Kursleiter: a.Kursleiter || '', Link: link || '…' }; }
  function einladungsText(a, link) {
    return fuellen(vorlage(a.Datum === addTage(heute(), 1) ? 'Erinnerung Übung' : 'Einladung Übung'), abendWerte(a, link));
  }
  function fensterZusagen(m) {
    const a = S.idx.abend[m.id];
    if (!a) return '';
    const zs = zusageZahlen(m.id);
    const eigene = eigeneVorlagen('uebung');
    const ev = m.vorlageId && eigene.find((v) => v.ID === m.vorlageId);
    const text = m.text !== undefined ? m.text : ev ? fuellen(ev.Text, abendWerte(a, m.link)) : einladungsText(a, m.link);
    let h = '<div class="klein">' + esc(abendText(a) + (a.Thema ? ' · ' + a.Thema : '')) + (m.link ? ' · Antworten bis ' + zeitPlus(a.Von, 30) : '') + '</div>' +
      '<div class="zahlen"><div><b class="t-ok">' + zs.ja + '</b>kommen</div><div><b class="t-miss">' + zs.nein + '</b>abgesagt</div><div><b>' + zs.offen + '</b>offen</div></div>';
    h += '<div class="abschnitt">Nachricht an die Community</div>';
    const erinnert = erinnertAm(a);
    if (erinnert) h += '<div class="klein t-ok" style="font-weight:600">✓ Erinnerung verschickt' + esc((a.Erinnert_von ? ' von ' + a.Erinnert_von : '') + ' um ' + erinnert.slice(11, 16) + ' Uhr') + '</div>';
    if (m.fehler) h += '<div class="hinweis-box">' + esc(m.fehler) + '</div>';
    else if (!m.link) h += '<div class="klein">Link wird erstellt …</div>';
    if (eigene.length) h += '<label class="feld">Vorlage<select data-wahl="einladung-vorlage"><option value="">' + (a.Datum === addTage(heute(), 1) ? 'Erinnerung Übung (Standard)' : 'Einladung Übung (Standard)') + '</option>' + eigene.map((v) => '<option value="' + esc(v.ID) + '"' + (v.ID === m.vorlageId ? ' selected' : '') + '>' + esc(v.Anlass) + '</option>').join('') + '</select></label>';
    h += '<textarea id="teilen-text" class="feld-text" style="min-height:9rem" aria-label="Nachricht">' + esc(text) + '</textarea>' +
      '<div class="knopfreihe"><button class="knopf haupt" data-act="teilen-wa" ' + (m.link ? '' : 'disabled') + '>In WhatsApp teilen</button><button class="knopf" data-act="teilen-system" ' + (m.link ? '' : 'disabled') + '>Teilen …</button></div>';
    const pers = aktivePersonen().map((p) => ({ p: p, z: zusageVon(m.id, p.ID) }));
    const rang = (x) => (x.z ? (x.z.Antwort === 'ja' ? 0 : 1) : 2);
    pers.sort((x, y) => rang(x) - rang(y) || name(x.p).localeCompare(name(y.p)));
    h += '<div class="abschnitt">Antworten</div><div class="karte" style="gap:0;padding:0.25rem 0.875rem">' + pers.map((x, i) =>
      '<div class="zeile" style="padding:0.5rem 0;' + (i < pers.length - 1 ? 'border-bottom:1px solid #EEE' : '') + '"><button class="pill-knopf pill ' + (x.z ? (x.z.Antwort === 'ja' ? 's-ok' : 's-miss') : 's-open') + '" data-act="zusage-setzen" data-abend="' + m.id + '" data-id="' + x.p.ID + '" aria-label="Antwort von ' + esc(x.p.Vorname) + ' ändern">' + (x.z ? (x.z.Antwort === 'ja' ? '✓ kommt' : '✕ abgesagt') : '– offen') + '</button>' +
      '<div class="wachsen"><div class="fett">' + esc(name(x.p)) + '</div>' + (x.z && x.z.Kommentar ? '<div class="klein">„' + esc(x.z.Kommentar) + '“</div>' : '') + '</div>' +
      (!x.z && m.link && telefonWa(x.p.Telefon) ? '<a class="rund-icon" style="background:#E3F2E7" target="_blank" rel="noopener" aria-label="' + esc(x.p.Vorname) + ' erinnern" href="' + esc(waLink(x.p, fuellen((eigeneVorlagen('uebung-person').find((v) => v.ID === m.einzelId) || {}).Text || vorlage('Zusage nachfragen'), Object.assign(abendWerte(a, m.link), { Vorname: x.p.Vorname })))) + '">' + ICON.wa + '</a>' : '') + '</div>').join('') + '</div>';
    h += '<div class="klein">Antwort antippen, um sie selbst einzutragen (z. B. bei mündlicher Zusage).' + (zs.offen && m.link ? ' Mit dem grünen Knopf erinnerst du Offene einzeln per WhatsApp.' : '') + '</div>';
    return fenster('Einladung und Zusagen', h);
  }
  function fensterQr(m) {
    const a = S.idx.abend[m.id];
    let h = '<div class="klein">' + esc(abendText(a) + (a.Thema ? ' · ' + a.Thema : '')) + '</div>';
    if (m.fehler) h += '<div class="hinweis-box">' + esc(m.fehler) + '</div>';
    else if (!m.link) h += '<div class="leer">QR-Code wird erstellt …</div>';
    else {
      h += '<div class="qr-box">' + (window.qrSvg ? window.qrSvg(m.link) : '') + '</div>' +
        '<div class="fett" style="text-align:center">Gilt am ' + esc(wochentag(a.Datum) + ' ' + lang(a.Datum)) + ' von ' + zeitPlus(a.Von, -60) + ' bis ' + zeitPlus(a.Bis, 60) + ' Uhr</div>' +
        '<div class="klein">Zeigen oder ausdrucken. Wer scannt, wählt den eigenen Namen und unterschreibt am eigenen Handy. Danach erscheint die Person hier und du bestätigst sie.</div>' +
        '<div class="knopfreihe"><button class="knopf" data-act="link-teilen" data-link="' + esc(m.link) + '">Link teilen</button></div>';
    }
    return fenster('QR-Code zum Einchecken', h);
  }
  async function textTeilen(text) {
    if (navigator.share) { try { await navigator.share({ text: text }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(text); toast('Text kopiert.'); } catch (e) { toast('Teilen nicht möglich.'); }
  }
  function planText(p) {
    const zeilen = [];
    let ort = '';
    ['Block 1', 'Block 2', 'Übungstag', 'Prüfung'].forEach((art) => {
      zutFuer(p.ID, art).filter((z) => ['verschoben', 'verpasst'].indexOf(z.Ergebnis) < 0).forEach((z) => {
        const t = termin(z.Termin_ID); if (!t) return;
        ort = ort || t.Ort || '';
        const wh = art === 'Prüfung' && zahl(z.Antritt) > 1 ? ' (WH' + (zahl(z.Antritt) - 1) + ')' : '';
        if (['teilgenommen', 'bestanden', 'nicht bestanden'].indexOf(z.Ergebnis) >= 0) { zeilen.push('✓ ' + art + wh + ': ' + STATUS_TEXT[z.Ergebnis].toLowerCase() + ' (' + lang(t.Beginn) + ')'); return; }
        zeilen.push('• ' + art + wh + (varianteSichtbar(t.Variante) ? ' – ' + t.Variante : '') + ': ' + lang(t.Beginn) + (t.Ende && t.Ende !== t.Beginn ? ' bis ' + lang(t.Ende) : '') +
          (t.Anmeldeschluss ? '\n   Anmeldung bis ' + lang(t.Anmeldeschluss) + (z.Angemeldet_am ? ' (angemeldet ✓)' : '') : ''));
      });
    });
    return fuellen(vorlage('Ausbildungsplan'), { Vorname: p.Vorname || '', Plan: (zeilen.length ? zeilen.join('\n') : 'Noch keine Termine eingeteilt.') + (ort ? '\n\nOrt: ' + ort : '') });
  }
  // ── Stunden aus Übungen: wer im Team war (ohne Angabe: der Kursleiter) ──
  function kursleiterIds(a) {
    return String(a.Kursleiter || '').split(',').map((n) => n.trim()).filter(Boolean).map((n) => (D().Nutzer.find((x) => x.Name === n) || {}).ID).filter(Boolean);
  }
  function abendAbschliessen(id, team) {
    const row = { ID: id, Abgeschlossen_am: heute() };
    if (team !== undefined) row.Team = team;
    aendern('Uebungsabende', row);
    S.modal = { typ: 'jetzt-pdf', id: id }; render();
  }
  function teamVon(a) {
    const t = String(a.Team || '').split(',').filter(Boolean);
    if (t.length) return t;
    const k = D().Nutzer.find((n) => n.Name && n.Name === a.Kursleiter);
    return k ? [k.ID] : [];
  }
  function uebungDauer(a) {
    const v = minuten(a.Von || einstellung('Uebungsabend_Von', '18:00')), b = minuten(a.Bis || einstellung('Uebungsabend_Bis', '20:00'));
    return v === null || b === null ? 0 : Math.max(0, (b - v) / 60);
  }
  // Nur stattgefundene Übungen zählen (heute oder früher)
  function uebungenVon(nid, monat) {
    return D().Uebungsabende.filter((a) => a.Datum && a.Datum <= heute() && (!monat || String(a.Datum).slice(0, 7) === monat) && teamVon(a).indexOf(nid) >= 0)
      .sort((a, b) => String(b.Datum).localeCompare(String(a.Datum)));
  }
  function stundenPersonen(monat) {
    const tp = D().Taetigkeit_Personen;
    return aktiveNutzer().map((n) => {
      const rows = tp.filter((x) => x.Nutzer_ID === n.ID && S.idx.taet[x.Taetigkeit_ID] && String(S.idx.taet[x.Taetigkeit_ID].Datum).slice(0, 7) === monat);
      // Seit 0.17.0: nur Zusatz-Tätigkeiten (Übungen sind über die Anwesenheitsliste gebucht)
      return { id: n.ID, summe: rows.reduce((s2, x) => s2 + zahl(S.idx.taet[x.Taetigkeit_ID].Stunden), 0), anzahl: rows.length, offen: rows.some((x) => !x.Uebermittelt_am) };
    }).filter((x) => x.anzahl);
  }
  function pdfStundenTeilen(ids, m) {
    const namen = ids.map(nutzerName).join(', ');
    pdfTeilen({ action: 'pdf_stunden', monat: m, nutzerIds: ids, nutzerId: ids[0], mitUebungen: false }, 'Stunden ' + MONATE[+m.slice(5) - 1] + ' ' + m.slice(0, 4) + ' · ' + namen, () => ids.forEach((id) => uebermitteln(id, m)));
  }
  function uebermitteln(nid, monat) {
    const liste = D().Taetigkeit_Personen.filter((x) => x.Nutzer_ID === nid && S.idx.taet[x.Taetigkeit_ID] && String(S.idx.taet[x.Taetigkeit_ID].Datum).slice(0, 7) === monat && !x.Uebermittelt_am)
      .map((x) => ['Taetigkeit_Personen', { Taetigkeit_ID: x.Taetigkeit_ID, Nutzer_ID: nid, Uebermittelt_am: heute(), Uebermittelt_von: S.auth.ich.Name }]);
    if (liste.length) aendernMehrere(liste);
  }
  async function pdfTeilen(body, titel, danach) {
    if (!navigator.onLine) { toast('Für das PDF braucht es Internet.'); return; }
    S.modal = null; render();
    if (S.queue.length) await abgleich();
    toast('PDF wird erstellt …');
    try {
      const r = await api(Object.assign({ key: S.auth.key }, body));
      if (!r.ok && r.wartet) { toast(r.fehler); return; } // seit 0.20.0: Seite „Nachtrag“ wird gerade erstellt
      if (!r.ok) throw new Error(r.fehler);
      const bin = atob(r.base64); const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const datei = new File([bytes], r.name, { type: 'application/pdf' });
      let geteilt = false;
      if (navigator.canShare && navigator.canShare({ files: [datei] })) {
        try { await navigator.share({ files: [datei], title: titel }); geteilt = true; } catch (e) { if (e.name === 'AbortError') return; }
      }
      if (!geteilt) {
        const u = URL.createObjectURL(datei); const l = document.createElement('a');
        l.href = u; l.download = r.name; document.body.appendChild(l); l.click(); l.remove();
        setTimeout(() => URL.revokeObjectURL(u), 60000);
      }
      if (danach) { S.modal = { typ: 'versendet', titel: titel, danach: danach }; render(); }
    } catch (e) { toast('PDF nicht möglich: ' + e.message); }
  }

  function abendHinweise() {
    const l = [];
    if (!S.auth) return l;
    const morgen = addTage(heute(), 1);
    const grenze = zahl(einstellung('Export_nicht_versendet_Tage', '2')) || 2;
    D().Uebungsabende.forEach((a) => {
      const offenQr = anwVonAbend(a.ID).filter((w) => w.Quelle === 'QR-Check-in' && !w.Bestaetigt_von).length;
      if (offenQr && !a.Abgeschlossen_am) l.push({ st: 'due', wann: 'jetzt', titel: offenQr + ' QR-Check-in' + (offenQr > 1 ? 's' : '') + ' bestätigen', sub: 'Übung ' + kurz(a.Datum) + (a.Thema ? ' · ' + a.Thema : ''), link: ['#/abend/' + a.ID, 'Öffnen'] });
      // Übung morgen: seit 0.17.0 als eigene Karte oben unter „Aktuell“ (morgenKarte)
      if (a.Abgeschlossen_am && !a.Exportiert_am) {
        const tage = -(tageBis(a.Abgeschlossen_am) || 0);
        l.push({ st: tage >= grenze ? 'due' : 'open', wann: tage >= grenze ? 'seit ' + tage + ' T.' : 'neu', titel: 'Anwesenheitsliste versenden', sub: 'Übung ' + kurz(a.Datum) + (a.Thema ? ' · ' + a.Thema : ''), act: ['pdf-abend', a.ID, 'PDF teilen'] });
      }
    });
    const dieser = heute().slice(0, 7);
    const offen = {};
    D().Taetigkeit_Personen.forEach((x) => {
      const t = S.idx.taet[x.Taetigkeit_ID];
      if (!t || x.Uebermittelt_am) return;
      const m = String(t.Datum).slice(0, 7);
      if (m >= dieser) return;
      const k = x.Nutzer_ID + '|' + m; offen[k] = (offen[k] || 0) + 1;
    });
    const proMonat = {};
    Object.keys(offen).sort().forEach((k) => { const [nid, m] = k.split('|'); (proMonat[m] = proMonat[m] || []).push(nid); });
    Object.keys(proMonat).sort().forEach((m) => {
      const ids = proMonat[m];
      l.push({ st: 'due', wann: MONATE[+m.slice(5) - 1].slice(0, 3), titel: 'Stunden ' + MONATE[+m.slice(5) - 1] + ' übermitteln', sub: ids.map((id) => nutzerName(id) + ' (' + offen[id + '|' + m] + ')').join(', '), act: ['pdf-stunden', ids.join(','), ids.length > 1 ? 'Ein PDF für alle' : 'PDF teilen', m] });
    });
    return l;
  }
  function hinweisKarte(x) {
    let knopf = '';
    if (x.link) knopf = '<a class="knopf haupt klein-k" href="' + x.link[0] + '">' + x.link[1] + '</a>';
    else if (x.act && kannSchreiben(x.act[0] === 'pdf-stunden' ? 'stunden' : 'uebung')) knopf = '<button class="knopf haupt klein-k" data-act="' + x.act[0] + '" data-id="' + esc(x.act[1]) + '"' + (x.act[3] ? ' data-monat="' + x.act[3] + '"' : '') + '>' + x.act[2] + '</button>';
    return '<div class="karte akt-karte"><div class="zeile oben"><span class="pill s-' + x.st + '">' + esc(x.wann) + '</span><div class="wachsen"><div class="fett">' + esc(x.titel) + '</div><div class="klein">' + esc(x.sub) + '</div></div></div>' +
      (knopf ? '<div class="knopfreihe">' + knopf + '</div>' : '') + '</div>';
  }

  function anwesenheitsDaten() {
    const ab = D().Uebungsabende.filter((a) => a.Datum && a.Datum <= heute()).sort((a, b) => a.Datum.localeCompare(b.Datum));
    const da = {}; D().Anwesenheiten.forEach((w) => { da[w.Abend_ID + '|' + w.Person_ID] = true; });
    const pers = D().Personen.filter((p) => p.Status === 'In Ausbildung' || (p.Status === 'Interessent' && anwVonPerson(p.ID).length > 0))
      .sort((a, b) => name(a).localeCompare(name(b)));
    return { ab: ab, da: da, pers: pers };
  }
  function seiteAnwesenheit() {
    const x = anwesenheitsDaten();
    const letzte = x.ab.slice(-10);
    let h = kopf('Anwesenheitsverlauf', 'Übungen', { zurueck: '#/abend', hilfe: 'anwesenheit' }) + '<main class="inhalt">';
    // Teilnahme pro Monat
    const monate = {};
    x.ab.forEach((a) => { const m = a.Datum.slice(0, 7); monate[m] = monate[m] || { abende: 0, tn: 0 }; monate[m].abende++; monate[m].tn += anwVonAbend(a.ID).length; });
    const mk = Object.keys(monate).sort().slice(-6);
    if (mk.length) {
      const max = Math.max.apply(null, mk.map((m) => monate[m].tn / monate[m].abende)) || 1;
      h += '<div class="abschnitt">Durchschnitt pro Übung</div><div class="karte"><div class="mini-diagramm" style="height:6rem" role="img" aria-label="Teilnehmende pro Übung je Monat">' + mk.map((m) => {
        const w = monate[m].tn / monate[m].abende;
        return '<div><span>' + (Math.round(w * 10) / 10).toLocaleString('de-AT') + '</span><i style="height:' + Math.max(4, Math.round(w / max * 100)) + '%"></i><span>' + MONATE[+m.slice(5) - 1].slice(0, 3) + '</span></div>';
      }).join('') + '</div></div>';
    }
    h += '<div class="abschnitt">Wer war wann da' + info('Die letzten 10 Übungen. ↑ ↓ vergleicht die letzten 4 Übungen mit den 4 davor (ab Eintritt in die Community).') + '</div>';
    if (!letzte.length || !x.pers.length) h += '<div class="leer">Noch keine Daten.</div>';
    else {
      h += '<div class="anwtab-wrap"><table class="anwtab"><thead><tr><th>Name</th>' + letzte.map((a) => '<th><span>' + wochentag(a.Datum) + '</span>' + kurz(a.Datum) + '</th>').join('') + '<th>Quote</th></tr></thead><tbody>';
      x.pers.forEach((p) => {
        const eig = x.ab.filter((a) => !p.Community_Eintritt || a.Datum >= p.Community_Eintritt);
        const n = eig.filter((a) => x.da[a.ID + '|' + p.ID]).length;
        const q = eig.length ? Math.round(n / eig.length * 100) : 0;
        const z = (arr) => arr.filter((a) => x.da[a.ID + '|' + p.ID]).length;
        const t1 = z(eig.slice(-4)), t0 = z(eig.slice(-8, -4));
        const trend = eig.length < 8 ? '' : t1 > t0 ? ' <span class="t-ok" aria-label="steigt">↑</span>' : t1 < t0 ? ' <span class="t-miss" aria-label="fällt">↓</span>' : ' <span aria-label="gleich">→</span>';
        h += '<tr><th><a href="#/person/' + p.ID + '">' + esc(p.Vorname + ' ' + (p.Nachname || '').charAt(0) + '.') + '</a></th>' + letzte.map((a) => {
          const vor = p.Community_Eintritt && a.Datum < p.Community_Eintritt;
          return '<td>' + (x.da[a.ID + '|' + p.ID] ? '<b class="t-ok">✓</b>' : vor ? '' : '<span style="color:#BBB">·</span>') + '</td>';
        }).join('') + '<td><b>' + q + '%</b>' + trend + '</td></tr>';
      });
      h += '<tr class="summe"><th>Gesamt</th>' + letzte.map((a) => '<td>' + anwVonAbend(a.ID).length + '</td>').join('') + '<td></td></tr></tbody></table></div>';
    }
    h += '<button class="knopf" data-act="csv-anwesenheit">Als Tabelle exportieren (alle Übungen)</button>';
    return h + '</main>' + leiste('abend');
  }
  async function csvAnwesenheit() {
    const x = anwesenheitsDaten();
    const zeilen = [['Name'].concat(x.ab.map((a) => lang(a.Datum) + (a.Thema ? ' ' + a.Thema : ''))).concat(['Anzahl'])];
    x.pers.filter((p) => !istTest(p)).forEach((p) => { const r = x.ab.map((a) => (x.da[a.ID + '|' + p.ID] ? 'x' : '')); zeilen.push([name(p)].concat(r).concat([String(r.filter(Boolean).length)])); });
    const csv = '﻿' + zeilen.map((r) => r.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(';')).join('\r\n');
    const datei = new File([csv], 'Anwesenheit_' + heute() + '.csv', { type: 'text/csv' });
    if (navigator.canShare && navigator.canShare({ files: [datei] })) { try { await navigator.share({ files: [datei], title: 'Anwesenheitsverlauf' }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    const u = URL.createObjectURL(datei); const l = document.createElement('a'); l.href = u; l.download = datei.name; document.body.appendChild(l); l.click(); l.remove();
  }

  // ── Öffentliche Seiten (Zusage-Link, QR-Check-in) ───────────
  function pubAus(hash) {
    const m = String(hash || '').match(/^#(c|z)=([a-z0-9]+)/i);
    return m ? { art: m[1] === 'c' ? 'qr' : 'zusage', token: m[2], status: 'laden', schritt: '', personId: '', ziffern: '', antwort: '', kommentar: '' } : null;
  }
  async function pubLaden() {
    const P = S.pub; if (!P) return;
    P.status = 'laden'; render();
    const ich = lade(LS_PUB, null);
    try {
      const r = await api({ action: 'abend_oeffentlich', token: P.token, personId: ich && ich.id, ziffern: ich && ich.ziffern });
      P.daten = r;
      if (!r.ok) { P.status = 'fehler'; P.fehler = r.fehler; }
      else {
        P.status = 'ok';
        const bekannt = ich && r.personen.some((x) => x.id === ich.id);
        if (P.art === 'zusage') {
          if (bekannt && r.meine) { P.personId = ich.id; P.ziffern = ich.ziffern || ''; P.antwort = r.meine.antwort || ''; P.kommentar = r.meine.kommentar || ''; P.schritt = r.meine.antwort ? 'wieder' : 'form'; }
          else P.schritt = 'form';
        } else { P.schritt = 'name'; P.vorschlag = bekannt ? ich.id : ''; }
      }
    } catch (e) { P.status = 'fehler'; P.fehler = 'netz'; }
    render();
  }
  async function pubZiffernPruefen() {
    const P = S.pub;
    try {
      const r = await api({ action: 'checkin_pruefen', token: P.token, personId: P.personId, ziffern: P.ziffern });
      // „nicht_angemeldet“: Schnittstelle noch vor 0.17.0 (kennt die Prüfung nicht) → weiter wie bisher
      if (r.ok || r.fehler === 'nicht_angemeldet') { P.schritt = 'unterschrift'; P.zfFehler = ''; }
      else if (['abgelaufen', 'abgeschlossen', 'ungueltig', 'zu_frueh'].indexOf(r.fehler) >= 0) { P.status = 'fehler'; P.fehler = r.fehler; }
      else { P.schritt = 'ziffern'; P.zfFehler = r.fehler; if (r.ziffern) P.ziffern = ''; }
    } catch (e) { P.schritt = 'ziffern'; P.zfFehler = 'Keine Verbindung. Bitte erneut versuchen.'; }
    render();
    if (P.schritt === 'ziffern') { const f = document.getElementById('pub-ziffern'); if (f) f.focus(); }
  }
  function pubZiffernWeiter() {
    const P = S.pub;
    if (!/^\d{3}$/.test(P.ziffern || '')) { P.zfFehler = 'Bitte die letzten 3 Ziffern deiner Handynummer eingeben.'; render(); const f = document.getElementById('pub-ziffern'); if (f) f.focus(); return; }
    P.schritt = 'pruefen'; render(); pubZiffernPruefen();
  }
  function pubPerson(id) { return ((S.pub.daten && S.pub.daten.personen) || []).find((x) => x.id === id); }
  function seiteOeffentlich() {
    const P = S.pub, d = P.daten || {};
    const qr = P.art === 'qr';
    const a = d.abend;
    let h = '<header class="kopf"><div class="titel"><div class="unter">RK Seiersberg · ' + (qr ? 'Check-in' : 'Übung') + '</div><h1>' + (qr ? 'Einchecken' : 'Zu- oder absagen') + '</h1></div></header><main class="inhalt">';
    const abendKarte = a ? '<div class="karte"><div class="klein" style="font-weight:700;letter-spacing:.04em">ÜBUNG</div><div class="gross">' + esc(wochentag(a.Datum) + ' ' + kurz(a.Datum) + ' · ' + a.Von + '–' + a.Bis) + '</div><div class="klein">' + esc((a.Thema || 'Übung') + (a.Kursleiter ? ' · Leitung: ' + a.Kursleiter : '')) + '</div></div>' : '';
    if (P.status === 'laden') return h + '<div class="leer">Wird geladen …</div></main>';
    if (P.status === 'fehler') {
      const t = {
        ungueltig: ['Link ungültig', 'Dieser Link gehört zu keiner Übung. Bitte den aktuellen Link aus der Gruppe verwenden.'],
        abgelaufen: qr ? ['Check-in geschlossen', 'Der QR-Code galt bis ' + (d.gueltigBis || '') + ' Uhr. Bitte direkt beim Übungsleiter melden.'] :
          ['Anmeldung geschlossen', 'Die Übung hat um ' + (a ? a.Von : '') + ' begonnen. Zu- und Absagen waren bis ' + (d.gueltigBis || '') + ' Uhr möglich. Du bist trotzdem da? Bitte direkt beim Übungsleiter melden oder per QR-Code einchecken.'],
        zu_frueh: ['Noch zu früh', 'Der Check-in öffnet eine Stunde vor Beginn' + (a ? ' (' + zeitPlus(a.Von, -60) + ' Uhr)' : '') + '.'],
        abgeschlossen: ['Übung abgeschlossen', 'Die Anwesenheitsliste ist schon abgeschlossen. Bitte direkt beim Übungsleiter melden.'],
        netz: ['Keine Verbindung', 'Bitte Internet prüfen und erneut versuchen.'],
      }[P.fehler] || ['Das hat nicht geklappt', P.fehler];
      return h + abendKarte + '<div class="karte gelb"><div class="gross">' + esc(t[0]) + '</div><div>' + esc(t[1]) + '</div></div>' +
        (P.fehler === 'netz' || P.fehler === 'zu_frueh' ? '<button class="knopf breit" data-act="pub-neu">Erneut versuchen</button>' : '') + '</main>';
    }
    if (qr) {
      if (P.schritt === 'name') {
        let liste = d.personen.slice();
        if (P.vorschlag) liste.sort((x, y) => (y.id === P.vorschlag) - (x.id === P.vorschlag));
        const zeile = (x) => '<button class="anw" data-act="pub-wahl" data-id="' + esc(x.id) + '" ' + (x.status ? 'disabled style="opacity:.55"' : '') + '><span class="wachsen"><span class="fett" style="display:block">' + esc(x.label) + '</span>' +
          (x.status ? '<span class="klein">schon eingecheckt</span>' : x.id === P.vorschlag ? '<span class="klein">zuletzt auf diesem Handy</span>' : '') + '</span><span aria-hidden="true" style="font-size:1.4rem;color:#999">›</span></button>';
        h += '<div class="klein">Schritt 1 von 3</div>' + abendKarte + '<div class="abschnitt">Wer bist du?</div>';
        // Wer zuletzt auf diesem Handy eingecheckt hat, steht als Abkürzung ganz oben
        const abk = P.vorschlag && liste[0] && liste[0].id === P.vorschlag && !liste[0].status ? P.vorschlag : '';
        if (abk) h += zeile(liste[0]);
        // Seit 0.15.0: gruppiert nach der Antwort im Zusage-Link, einklappbar wie bei den Dokumenten (Zustand je Handy gemerkt)
        [['ja', 'Zugesagt', true], ['', 'Keine Antwort', true], ['nein', 'Abgesagt', false]].forEach((g) => {
          const l = liste.filter((x) => String(x.zusage || '') === g[0] && x.id !== abk).sort((u, v) => String(u.label).localeCompare(String(v.label), 'de'));
          if (!l.length) return;
          const k = 'volo.pub.auf.' + (g[0] || 'keine');
          h += '<details class="anl doku-gruppe pub-gruppe" data-merk="' + k + '"' + (lade(k, g[2]) ? ' open' : '') + '><summary>' + esc(g[1]) + '<span class="klein doku-zahl">' + l.length + '</span></summary><div class="pub-liste">' + l.map(zeile).join('') + '</div></details>';
        });
        h += '<div class="klein">Nicht in der Liste? Bitte kurz beim Übungsleiter melden.</div>';
      } else if (P.schritt === 'ziffern' || P.schritt === 'pruefen') {
        // Seit 0.17.0: Bestätigung mit den letzten 3 Handyziffern, wie beim Zusage-Link
        const x = pubPerson(P.personId);
        h += '<div class="klein">Schritt 2 von 3</div><div class="gross">Hallo ' + esc(x ? x.label : '') + '</div>';
        if (P.schritt === 'pruefen') h += '<div class="leer">Wird geprüft …</div>';
        else h += '<form data-form="pub-ziffern" class="karte"><label class="feld">Zur Bestätigung: die letzten 3 Ziffern deiner Handynummer<input id="pub-ziffern" inputmode="numeric" autocomplete="off" value="' + esc(P.ziffern) + '" style="font-size:1.4rem;letter-spacing:.4em;max-width:8rem"></label>' +
          (P.zfFehler ? '<div class="t-miss fett" role="alert">' + esc(P.zfFehler) + '</div>' : '') +
          '<label class="zeile" style="font-weight:600;cursor:pointer"><input type="checkbox" id="pub-merken"' + (P.merken !== false ? ' checked' : '') + ' style="width:1.4rem;height:1.4rem;accent-color:#C8001A;flex:none"> Auf diesem Handy merken</label>' +
          '<button class="knopf haupt breit" type="submit">Weiter zur Unterschrift</button></form><button class="knopf breit" data-act="pub-zurueck">Anderen Namen wählen</button>' +
          '<div class="klein">Keine Handynummer hinterlegt oder neue Nummer? Bitte kurz beim Übungsleiter melden.</div>';
      } else if (P.schritt === 'unterschrift') {
        const x = pubPerson(P.personId);
        h += '<div class="klein">Schritt 3 von 3</div><div class="gross">Hallo ' + esc(x ? x.label : '') + '</div>' +
          '<div class="zeile"><span class="wachsen fett">Bitte hier unterschreiben</span><button class="knopf klein-k" data-act="sig-loeschen">Löschen</button></div>' +
          '<div class="unterschrift-feld"><canvas id="sig" width="700" height="300" aria-label="Unterschriftsfeld"></canvas><span id="sig-hinweis">Mit dem Finger unterschreiben</span></div>' +
          '<div class="klein">Ich bestätige, dass ich heute bei der Übung anwesend bin. Die Unterschrift landet nur auf der Anwesenheitsliste dieser Übung.</div>' +
          '<button class="knopf haupt breit" id="sig-ok" data-act="pub-checkin" disabled>Absenden</button><button class="knopf breit" data-act="pub-zurueck">Anderen Namen wählen</button>';
      } else {
        h += '<div class="karte gruen" style="align-items:center;text-align:center;padding:1.5rem"><span class="kreis an" style="width:3.5rem;height:3.5rem;font-size:1.8rem">✓</span><div class="gross">Danke, ' + esc(P.vorname || '') + '!</div><div>Du bist für die Übung am ' + esc(wochentag(a.Datum) + ' ' + kurz(a.Datum)) + ' eingecheckt.</div></div>' +
          '<div class="karte"><div>✓ Name und Unterschrift gesendet</div><div>' + esc(a.Kursleiter || 'Der Übungsleiter') + ' bestätigt deine Anwesenheit</div></div><div class="klein">Du kannst diese Seite jetzt schließen. Falschen Namen gewählt? Bitte kurz beim Übungsleiter melden.</div>';
      }
      return h + '</main>';
    }
    // Zusage
    if (P.schritt === 'danke') {
      const ja = P.antwort === 'ja';
      return h + '<div class="karte ' + (ja ? 'gruen' : '') + '" style="align-items:center;text-align:center;padding:1.5rem"><span class="kreis ' + (ja ? 'an' : '') + '" style="width:3.5rem;height:3.5rem;font-size:1.8rem">' + (ja ? '✓' : '✕') + '</span><div class="gross">Danke, ' + esc(P.vorname || '') + '!</div>' +
        '<div>' + (ja ? 'Du hast für ' + esc(wochentag(a.Datum) + ' ' + kurz(a.Datum)) + ' um ' + esc(a.Von) + ' zugesagt. Bis dann!' : 'Du hast für ' + esc(wochentag(a.Datum) + ' ' + kurz(a.Datum)) + ' abgesagt. Vielleicht beim nächsten Mal!') + '</div></div>' +
        (ja ? '<div class="klein">Bei der Übung checkst du wie gewohnt per QR-Code ein und unterschreibst.</div>' : '') +
        '<button class="knopf breit" data-act="pub-aendern">Antwort ändern</button><div class="klein">Du kannst diese Seite jetzt schließen. Änderungen sind bis ' + esc(d.gueltigBis) + ' Uhr am Tag der Übung möglich.</div></main>';
    }
    h += abendKarte;
    const x = P.personId ? pubPerson(P.personId) : null;
    if (P.schritt === 'wieder' && x) {
      h += '<div class="gross">Hallo ' + esc(x.label) + '!</div><div class="karte"><div class="klein">Deine Antwort' + (d.meine && d.meine.zeitpunkt ? ' vom ' + esc(zeitstempel(d.meine.zeitpunkt)) : '') + '</div><div class="gross ' + (d.meine && d.meine.antwort === 'ja' ? 't-ok' : 't-miss') + '">' + (d.meine && d.meine.antwort === 'ja' ? '✓ Ich komme' : '✕ Ich komme nicht') + '</div></div>' +
        '<div class="abschnitt">Antwort ändern?</div>';
    } else {
      h += '<div class="abschnitt">1. Wer bist du?</div>';
      if (x) h += '<div class="anw an"><span class="kreis an">✓</span><span class="wachsen fett">' + esc(x.label) + '</span><button class="knopf klein-k" data-act="pub-person-weg">ändern</button></div>' +
        '<label class="feld">Zur Sicherheit: letzte 3 Ziffern deiner Handynummer<input id="pub-ziffern" inputmode="numeric" autocomplete="off" value="' + esc(P.ziffern) + '" style="font-size:1.4rem;letter-spacing:.4em;max-width:8rem"></label>';
      else h += '<label class="wahl pub-name"><span class="sr">Deinen Namen wählen</span><select data-wahl="pub-name" aria-label="Deinen Namen wählen"><option value="">Bitte deinen Namen wählen …</option>' +
        d.personen.slice().sort((u, v) => String(u.label).localeCompare(String(v.label), 'de')).map((y) => '<option value="' + esc(y.id) + '">' + esc(y.label) + '</option>').join('') +
        '</select></label><div class="klein">Nicht in der Liste? Bitte kurz beim Übungsleiter melden.</div>';
      h += '<div class="abschnitt">2. Kommst du?</div>';
    }
    h += '<div class="knopfreihe"><button class="knopf ' + (P.antwort === 'ja' ? 'gruen an-voll' : '') + '" style="min-height:3.5rem" data-act="pub-antwort" data-a="ja" aria-pressed="' + (P.antwort === 'ja') + '">✓ Ich komme</button>' +
      '<button class="knopf ' + (P.antwort === 'nein' ? 'rot-voll' : '') + '" style="min-height:3.5rem" data-act="pub-antwort" data-a="nein" aria-pressed="' + (P.antwort === 'nein') + '">✕ Ich komme nicht</button></div>' +
      '<label class="feld">Kommentar (optional)<textarea id="pub-kommentar" maxlength="200" placeholder="z. B. komme etwas später">' + esc(P.kommentar) + '</textarea></label>' +
      '<button class="knopf haupt breit" data-act="pub-senden"' + (P.senden ? ' disabled' : '') + '>' + (P.senden ? 'Wird gesendet …' : P.schritt === 'wieder' ? 'Speichern' : 'Antwort senden') + '</button>';
    if (P.schritt === 'wieder' && x) h += '<div class="klein">Dieses Handy ist für ' + esc(x.label) + ' gespeichert. Nicht du? <button class="knopf klein-k" data-act="pub-anderer">Anderen Namen wählen</button></div>';
    return h + '</main>';
  }

  // ── Aktionen ────────────────────────────────────────────────
  function anfUmschalten(pid, aid) {
    const vorhanden = D().Erledigungen.find((e) => e.Person_ID === pid && e.Anforderung_ID === aid);
    if (vorhanden && vorhanden.Erledigt_am) aendern('Erledigungen', { ID: vorhanden.ID }, 'delete');
    else aendern('Erledigungen', { ID: vorhanden ? vorhanden.ID : 'E-' + pid + '-' + aid, Person_ID: pid, Anforderung_ID: aid, Erledigt_am: heute(), Eingetragen_von: S.auth.ich.Name });
  }

  const AKTION = {
    'eri-einstellen': (el) => { S.modal = { typ: 'erinnerung', t: el.dataset.t }; render(); },
    'eri-fwko': () => { S.modal = { typ: 'fwko-nummer' }; render(); },
    'eri-standard': (el) => {
      const f = el.closest('form'), st = eriStandard(), t = S.modal && S.modal.t;
      Object.keys(st).forEach((k) => { const e = f.elements[k]; if (e) e.value = st[k]; });
      const std = (PUSH_THEMEN.find((x) => x[0] === t) || [])[3] || PUSH_ROLLEN;
      f.querySelectorAll('input[name="rolle"]').forEach((c) => { c.checked = std.indexOf(c.value) >= 0; });
      toast('Standard eingestellt – noch „Speichern“ tippen.');
    },
    gesehen: (el) => {
      const id = el.dataset.id, l = gesehenListe();
      l[id] = Date.now(); speichere(LS.gesehen, l); render();
      toast('Für dich ausgeblendet.', 'Rückgängig', () => { const m = gesehenListe(); delete m[id]; speichere(LS.gesehen, m); render(); });
    },
    zurueck: (el, e) => {
      e.preventDefault();
      if (navStapel.length > 1) history.back();
      else location.hash = el.getAttribute('href');
    },
    abgleich: () => { if (!navigator.onLine) toast('Kein Internet. Änderungen bleiben am Handy gespeichert.'); abgleich(); },
    hilfe: (el) => { S.modal = { typ: 'hilfe', bereich: el.dataset.bereich || 'allgemein' }; render(); },
    'hilfe-kapitel': (el) => { S.modal = { typ: 'hilfe', bereich: S.modal.bereich, kapitel: +el.dataset.k }; render(); const f = document.querySelector('.fenster'); if (f) f.scrollTop = 0; },
    hint: (el) => { S.modal = { typ: 'hint', text: el.dataset.text }; render(); },
    'neu-in-version': () => { S.modal = { typ: 'neu' }; render(); },
    'fenster-zu': () => {
      S.modal = null;
      if (S.aufgWartend) { S.modal = { typ: 'neue-aufgaben', liste: S.aufgWartend }; S.aufgWartend = null; }
      render();
    },
    'zu-aufgaben': () => { S.modal = null; S.aufgabenTab = 'meine'; location.hash = '#/aufgaben'; render(); },
    'fenster-zu-hintergrund': (el, e) => { if (e.target === el) { S.modal = null; render(); } },
    pin: (el) => pinTaste(el.dataset.t),
    abmelden: () => abmelden(false),
    filter: (el) => { S.filter[el.dataset.f] = !S.filter[el.dataset.f]; render(); },
    schrift: (el) => { const s = +el.dataset.s; speichere(LS.schrift, s); schriftSetzen(s); render(); },
    'person-neu': () => { S.modal = { typ: 'person' }; render(); },
    'person-bearbeiten': (el) => { S.modal = { typ: 'person', id: el.dataset.id }; render(); },
    community: (el) => { if (!communityFrei(person(el.dataset.id))) { toast('Nicht möglich: erst wenn alles da und weitergeleitet ist.'); return; } S.modal = { typ: 'community', id: el.dataset.id }; render(); },
    'fwko-erinnern': (el) => { S.modal = { typ: 'fwko-erinnern', id: el.dataset.id }; render(); },
    'fwko-bild': (el) => bildZeigen(el.dataset.id),
    'fwko-ja': (el) => {
      const p = person(el.dataset.id), b = fwkoBeendet(p); if (!p || !b) return;
      const kopie = zeilenKopie('Personen', [p]);
      const geloescht = /gelöscht/.test(b.grund || '');
      const grund = GRUENDE.indexOf(b.grund) >= 0 ? b.grund : 'Sonstiges';
      const kommentar = grund === 'Sonstiges' ? [geloescht ? 'Fehleintrag (in der FWKO-App gelöscht)' : b.grund, b.kommentar].filter(Boolean).join(' – ') : (b.kommentar || '');
      aendern('Personen', { ID: p.ID, Status: 'Ausgeschieden', Ende_am: heute(), Ende_Grund: grund, Ende_Kommentar: kommentar, Telefon: '', FWKO_Beendet: JSON.stringify(Object.assign({}, b, { antwort: 'ja' })) });
      toast(p.Vorname + ': auch hier ausgeschieden.', 'Rückgängig', () => wiederherstellen(kopie)); render();
    },
    'fwko-nein': (el) => {
      const p = person(el.dataset.id), b = fwkoBeendet(p); if (!p || !b) return;
      aendern('Personen', { ID: p.ID, FWKO_Beendet: JSON.stringify(Object.assign({}, b, { antwort: 'nein' })) });
      toast(p.Vorname + ' bleibt hier (Kennzeichen „in FWKO beendet“).'); render();
    },
    'fwko-wieder': async (el) => {
      const p = person(el.dataset.id), b = fwkoBeendet(p); if (!p || !b) return;
      if (!(await frage(p.Vorname + ' bei der FWKO wieder aufnehmen?\n\nDie FWKO-App setzt die Person wieder auf „In Aufnahme“.', 'Wieder aufnehmen'))) return;
      aendern('Personen', { ID: p.ID, FWKO_Beendet: JSON.stringify(Object.assign({}, b, { antwort: 'wieder' })) });
      toast('Die FWKO-App nimmt ' + p.Vorname + ' wieder auf.'); render();
    },
    abschliessen: (el) => { S.modal = { typ: 'abschliessen', id: el.dataset.id }; render(); },
    ausscheiden: (el) => { S.modal = { typ: 'ausscheiden', id: el.dataset.id }; render(); },
    anf: (el) => { if (fwkoPflegt(person(el.dataset.id))) { toast('Diese Haken pflegt die Freiwilligenkoordination in der FWKO-App.'); return; } anfUmschalten(el.dataset.id, el.dataset.aid); render(); },
    angemeldet: (el) => zutSetzen(el.dataset.zid, 'angemeldet'),
    zuteilen: (el) => { S.modal = { typ: 'zuteilen', id: el.dataset.id, art: el.dataset.art, ersetzen: !!el.dataset.ersetzen }; render(); },
    'zut-vergangen': () => { if (S.modal && S.modal.typ === 'zuteilen' && istAdmin()) { S.modal.vergangen = !S.modal.vergangen; render(); } },
    ergebnis: (el) => { S.modal = { typ: 'ergebnis', zid: el.dataset.zid }; render(); },
    'ergebnis-setzen': (el) => zutSetzen(el.dataset.zid, el.dataset.e),
    'zut-status': (el) => zutSetzen(el.dataset.zid, el.dataset.s),
    'zut-bearbeiten': (el) => { S.modal = { typ: 'ergebnis', zid: el.dataset.zid, voll: true }; render(); },
    erinnern: (el) => { S.modal = { typ: 'erinnern', id: el.dataset.id }; render(); },
    'erinnern-punkt': (el) => {
      const i = +el.dataset.i, a2 = S.modal.ausw || [];
      S.modal.ausw = a2.indexOf(i) >= 0 ? a2.filter((x) => x !== i) : a2.concat([i]);
      S.modal.text = undefined; render();
    },
    'erinnern-alle': () => {
      const p = person(S.modal.id); const n = punkte(p).filter((x) => x.st !== 'ok' && x.st !== 'reg').length;
      S.modal.ausw = (S.modal.ausw || []).length === n ? [] : Array.from({ length: n }, (_, i) => i);
      S.modal.text = undefined; render();
    },
    'senden-wa': (el) => { const p = person(el.dataset.id); const t = document.getElementById('erinnern-text').value; const l = waLink(p, t); if (l) window.open(l, '_blank'); else toast('Keine Telefonnummer hinterlegt.'); },
    'senden-sms': (el) => { const p = person(el.dataset.id); const t = document.getElementById('erinnern-text').value; const l = smsLink(p, t); if (l) location.href = l; else toast('Keine Telefonnummer hinterlegt.'); },
    'abend-neu': () => { S.modal = { typ: 'abend' }; render(); },
    'abend-bearbeiten': (el) => { S.modal = { typ: 'abend', id: el.dataset.id }; render(); },
    'auswahl-start': () => { S.abendAuswahl = new Set(); render(); },
    'auswahl-ende': () => { S.abendAuswahl = null; render(); },
    'abend-waehlen': (el) => { const id = el.dataset.id; if (S.abendAuswahl.has(id)) S.abendAuswahl.delete(id); else S.abendAuswahl.add(id); render(); },
    'abend-mehr': () => { S.abendMehr = (S.abendMehr || 20) + 20; render(); },
    'abend-alle-vergangen': () => { D().Uebungsabende.filter((a) => a.Datum < heute()).forEach((a) => S.abendAuswahl.add(a.ID)); render(); },
    'abende-loeschen': async () => {
      const ids = Array.from(S.abendAuswahl);
      if (!ids.length) return;
      const ws = D().Anwesenheiten.filter((w) => ids.indexOf(w.Abend_ID) >= 0);
      const vers = ids.filter((id) => S.idx.abend[id] && S.idx.abend[id].Exportiert_am).length;
      if (!(await frage(ids.length + (ids.length === 1 ? ' Übung' : ' Übungen') + ' löschen?' + (ws.length ? '\n\nDabei werden auch ' + ws.length + ' Anwesenheit(en) samt Unterschrift entfernt.' : '') + (vers ? '\n\nAchtung: Bei ' + vers + ' davon wurde die Anwesenheitsliste bereits versendet.' : '')))) return;
      const kopie = zeilenKopie('Uebungsabende', ids.map((id) => S.idx.abend[id]).filter(Boolean)).concat(zeilenKopie('Anwesenheiten', ws));
      aendernMehrere(ws.map((w) => ['Anwesenheiten', { ID: w.ID }, 'delete']).concat(ids.map((id) => ['Uebungsabende', { ID: id }, 'delete'])));
      S.abendAuswahl = null; toast(ids.length + (ids.length === 1 ? ' Übung gelöscht.' : ' Übungen gelöscht.'), 'Rückgängig', () => wiederherstellen(kopie)); render();
    },
    'abend-loeschen': async (el) => {
      const a = S.idx.abend[el.dataset.id]; if (!a) return;
      const ws = anwVonAbend(a.ID);
      const fr = 'Übung vom ' + lang(a.Datum) + (a.Thema ? ' (' + a.Thema + ')' : '') + ' löschen?' +
        (ws.length ? '\n\nDabei werden auch ' + ws.length + ' Anwesenheit(en) samt Unterschrift entfernt.' : '') + (a.Exportiert_am ? '\n\nAchtung: Die Anwesenheitsliste wurde bereits versendet.' : '');
      if (!(await frage(fr))) return;
      const kopie = zeilenKopie('Uebungsabende', [a]).concat(zeilenKopie('Anwesenheiten', ws));
      aendernMehrere(ws.map((w) => ['Anwesenheiten', { ID: w.ID }, 'delete']).concat([['Uebungsabende', { ID: a.ID }, 'delete']]));
      S.modal = null; toast('Übung gelöscht.', 'Rückgängig', () => wiederherstellen(kopie));
      if (route()[0] === 'abend' && route()[1]) location.hash = '#/abend'; else render();
    },
    anwesend: async (el, e) => {
      const innen = e.target.closest('button');
      if (innen && innen !== el) return;
      const abend = el.dataset.abend, pid = el.dataset.id;
      const w = anwesenheitVon(abend, pid);
      if (w) {
        if (w.Unterschrift_Datei && !(await frage(name(person(pid)) + ' hat schon unterschrieben. Trotzdem als nicht anwesend markieren?'))) return;
        aendern('Anwesenheiten', { ID: w.ID }, 'delete');
      } else {
        const wid = 'W-' + abend + '-' + pid;
        aendern('Anwesenheiten', { ID: wid, Abend_ID: abend, Person_ID: pid, Quelle: 'Übungsleiter', Bestaetigt_von: S.auth.ich.Name, Erfasst_am: jetztIso() });
        S.modal = { typ: 'unterschrift', wid: wid };
      }
      render();
    },
    unterschrift: (el) => { S.modal = { typ: 'unterschrift', wid: el.dataset.wid }; render(); },
    'sig-loeschen': () => { const c = document.getElementById('sig'); if (c) { c.getContext('2d').clearRect(0, 0, c.width, c.height); c._gezeichnet = false; document.getElementById('sig-ok').disabled = true; document.getElementById('sig-hinweis').style.display = ''; } },
    'sig-speichern': (el) => { const c = document.getElementById('sig'); if (!c || !c._gezeichnet) return; signaturSpeichern(el.dataset.wid, signaturDaten(c)); S.modal = null; toast('Unterschrift gespeichert.'); render(); },
    'zeit-abweichend': (el) => { S.modal = { typ: 'zeit', wid: el.dataset.wid }; render(); },
    'abend-abschliessen': (el) => {
      const a = S.idx.abend[el.dataset.id]; if (!a) return;
      // Seit 0.17.0: Steht außer dem Kursleiter noch jemand im Team, kurz fragen, wer wirklich da war
      const leit = kursleiterIds(a);
      if (String(a.Team || '').split(',').filter((id) => id && leit.indexOf(id) < 0).length) { S.modal = { typ: 'team-da', id: a.ID }; render(); return; }
      abendAbschliessen(a.ID);
    },
    'abend-oeffnen': async (el) => {
      const a = S.idx.abend[el.dataset.id]; if (!a) return;
      if (!(await frage('Übung wieder öffnen?\n\nDanach kannst du Anwesenheit und Unterschriften ändern. Zum Schluss wieder „Übung abschließen“.' + (a.Exportiert_am ? '\n\nDie Anwesenheitsliste wurde schon versendet – nach Änderungen bitte neu versenden.' : '') + (a.Unterschriften_geloescht ? '\n\nDie Unterschrift-Bilder sind schon gelöscht. Wer jetzt dazukommt oder entfernt wird, steht nach dem Abschließen auf einer Seite „Nachtrag“ der Liste.' : ''), 'Öffnen'))) return;
      const alt = a.Abgeschlossen_am;
      aendern('Uebungsabende', { ID: a.ID, Abgeschlossen_am: '' }); toast('Übung wieder offen.', 'Rückgängig', () => { aendern('Uebungsabende', { ID: a.ID, Abgeschlossen_am: alt }); render(); }); render();
    },
    'versand-zurueck': async (el) => {
      const a = S.idx.abend[el.dataset.id]; if (!a) return;
      if (!(await frage('Versand-Vermerk zurücknehmen?\n\nDie Übung gilt dann wieder als „nicht versendet“ und die Erinnerung kommt wieder.', 'Zurücknehmen'))) return;
      const alt = { ID: a.ID, Exportiert_am: a.Exportiert_am, Exportiert_von: a.Exportiert_von || '' };
      aendern('Uebungsabende', { ID: a.ID, Exportiert_am: '', Exportiert_von: '' }); toast('Vermerk entfernt.', 'Rückgängig', () => { aendern('Uebungsabende', alt); render(); }); render();
    },
    'tel-land-auf': () => { const l = document.getElementById('tel-liste'); if (l) l.hidden = !l.hidden; },
    'tel-land': (el) => {
      const k = el.dataset.k, f = el.closest('form'); if (!f) return;
      f.Tel_Land.value = k; f.querySelector('.tel-land').innerHTML = telLandKnopf(k);
      const l = LAENDER.find((x) => x[0] === k), nr = f.Telefon;
      nr.placeholder = l ? l[3] : '+48 123 456 789';
      if (k === 'XX') { if (nr.value && nr.value.charAt(0) !== '+') nr.value = '+' + nr.value.replace(/[^0-9]/g, ''); } else if (nr.value && nr.value.charAt(0) !== '+') nr.value = telGruppen(k, telNational(k, nr.value));
      document.getElementById('tel-liste').hidden = true; document.getElementById('tel-vorschau').textContent = telVorschau(k, nr.value); nr.focus();
    },
    'abend-kopieren': (el) => { S.modal = { typ: 'abend', vorlage: el.dataset.id }; render(); },
    'person-loeschen': async (el) => {
      const p = person(el.dataset.id); if (!p) return;
      if (!personLoeschbar(p)) { toast('Nicht möglich: Die Person hat schon Termine oder Anwesenheiten. Bitte „Ausscheiden“ verwenden.'); return; }
      const test = istTest(p);
      if (!(await frage(test ? 'Testeintrag ' + name(p) + ' löschen?\n\nEntfernt auch seine Haken, Zusagen, Termine und Anwesenheiten.'
        : name(p) + ' endgültig löschen?\n\nNur für Fehleinträge (doppelt, Tippfehler, Test). Die Person verschwindet auch aus Historie und Statistik.'))) return;
      const er = D().Erledigungen.filter((x) => x.Person_ID === p.ID), zs = D().Zusagen.filter((x) => x.Person_ID === p.ID);
      const aw = test ? D().Anwesenheiten.filter((x) => x.Person_ID === p.ID) : [], zt = test ? D().Zuteilungen.filter((x) => x.Person_ID === p.ID) : [];
      const kopie = zeilenKopie('Personen', [p]).concat(zeilenKopie('Erledigungen', er), zeilenKopie('Zusagen', zs), zeilenKopie('Anwesenheiten', aw), zeilenKopie('Zuteilungen', zt));
      aendernMehrere([].concat(er.map((x) => ['Erledigungen', { ID: x.ID }, 'delete']), zs.map((x) => ['Zusagen', { ID: x.ID }, 'delete']),
        aw.map((x) => ['Anwesenheiten', { ID: x.ID }, 'delete']), zt.map((x) => ['Zuteilungen', { ID: x.ID }, 'delete']), [['Personen', { ID: p.ID }, 'delete']]));
      S.modal = null; location.hash = '#/volontaere';
      toast(name(p) + ' gelöscht.', 'Rückgängig', () => { wiederherstellen(kopie); location.hash = '#/person/' + p.ID; });
    },
    'nutzer-name': (el) => { S.modal = { typ: 'nutzer-name', id: el.dataset.id }; render(); },
    warteschlange: () => { S.modal = { typ: 'warteschlange' }; render(); if (S.online && S.queue.length) abgleich(); },
    'abgleich-zu': () => { S.modal = null; if (!navigator.onLine) toast('Kein Internet. Änderungen bleiben am Handy gespeichert.'); abgleich(); render(); },
    einfuehrung: () => { S.modal = { typ: 'einfuehrung' }; render(); },
    'pin-aendern': () => { S.pinEingabe = ''; S.pinAendern = { schritt: 'alt', neu: '', fehler: 0 }; window.scrollTo(0, 0); render(); },
    'pin-aendern-ende': () => { S.pinEingabe = ''; S.pinAendern = null; render(); },
    'stat-csv': () => {
      const d = statDaten(), jahr = S.statJahr, wer = S.statPerson || '';
      const z = d.reihen.filter((r) => r.j === jahr && (!wer || r.nid === wer)).sort((a, b) => String(a.d).localeCompare(String(b.d)) || nutzerName(a.nid).localeCompare(nutzerName(b.nid)))
        .map((r) => [r.d, nutzerName(r.nid), r.art === 'uebung' ? 'Übung' : 'Zusatz-Tätigkeit', r.art === 'uebung' ? (r.thema || 'Übung') : r.was, String(Math.round(r.h * 100) / 100).replace('.', ','), r.gemeinsam ? 'ja' : 'nein']);
      csvTeilen('Stunden_' + jahr + (wer ? '_' + nutzerName(wer).replace(/[^A-Za-zÄÖÜäöüß0-9]+/g, '_') : '') + '.csv', ['Datum', 'Person', 'Art', 'Was', 'Stunden', 'Gemeinsam'], z);
    },
    monat: (el) => { const [j, m] = S.monat.split('-').map(Number); const d = new Date(j, m - 1 + Number(el.dataset.d), 1); S.monat = d.getFullYear() + '-' + pad(d.getMonth() + 1); render(); },
    'std-person': (el) => { S.stdPerson = el.dataset.id; render(); },
    uebermittelt: async (el) => {
      const nid = el.dataset.id, n = S.idx.nutzer[nid];
      if (!(await frage('Stunden von ' + (n ? n.Name : '') + ' für ' + MONATE[+S.monat.slice(5) - 1] + ' als übermittelt markieren?'))) return;
      uebermitteln(nid, S.monat);
      render();
    },
    'taet-neu': () => { S.modal = { typ: 'taet' }; render(); },
    'taet-bearbeiten': (el) => { S.modal = { typ: 'taet', id: el.dataset.id }; render(); },
    'aufgabe-neu': () => { S.modal = { typ: 'aufgabe', bereich: location.hash.indexOf('#/aufgaben') === 0 ? S.aufgBereich : '' }; render(); },
    'aufgabe-erledigt': (el) => {
      const a = D().Aufgaben.find((x) => x.ID === el.dataset.id);
      if (!a) return;
      const war = a.Erledigt_am;
      aendern('Aufgaben', war ? { ID: a.ID, Erledigt_am: '', Erledigt_von: '' } : { ID: a.ID, Erledigt_am: heute(), Erledigt_von: S.auth.ich.Name });
      if (el.dataset.zu) S.modal = null;
      render();
      if (!war) toast('Erledigt.', 'Rückgängig', () => { aendern('Aufgaben', { ID: a.ID, Erledigt_am: '', Erledigt_von: '' }); render(); });
    },
    'ziel-nochmal': () => { S.zielSuche = null; render(); },
    'aufgabe-bearbeiten': (el) => { S.modal = { typ: 'aufgabe', id: el.dataset.id }; render(); },
    'aufg-tab': (el) => { S.aufgabenTab = el.dataset.t; speichere('volo.aufg.sicht', S.aufgabenTab); render(); },
    'aufg-reiter': (el) => { S.aufgBereich = el.dataset.b; speichere('volo.aufg.reiter', S.aufgBereich); render(); },
    'hist-jahr': (el) => { S.histJahr = el.dataset.j; render(); },
    'hist-wh': () => { S.histWh = !S.histWh; render(); },
    zuruecksetzen: async (el) => {
      if (!(await frage('Feld „' + el.dataset.feld + '“ auf „' + (el.dataset.alt || 'leer') + '“ zurücksetzen?'))) return;
      const row = { ID: el.dataset.id }; row[el.dataset.feld] = el.dataset.alt;
      aendern(el.dataset.blatt, row); toast('Zurückgesetzt.'); render();
    },
    'termin-neu': () => { S.modal = { typ: 'termin' }; render(); },
    'akt-zeit': (el) => { const E = aktEinstellung(); E.zeit = E.zeit === el.dataset.z ? '' : el.dataset.z; speichere('volo.akt', E); S.aktAlle = false; render(); },
    'akt-reset': () => { S.akt = { zeit: '', bereich: '', sort: aktEinstellung().sort }; speichere('volo.akt', S.akt); render(); },
    'akt-alle': () => { S.aktAlle = !S.aktAlle; render(); },
    'push-ein': () => pushEin(),
    'push-aus': () => pushAus(false),
    'push-test': async () => {
      try {
        const r = await api({ action: 'push_test', key: S.auth.key });
        if (!r.ok) throw new Error(r.fehler);
        toast(r.gesendet ? 'Test gesendet. Die Benachrichtigung kommt in wenigen Sekunden.' : 'Kein Gerät erreicht. Bitte aus- und wieder einschalten.');
      } catch (e) { toast('Nicht möglich: ' + (e.message || e)); }
    },
    'doku-neu': () => { dokuListeLaden(true); toast('Wird aktualisiert …', null, null, 'dezent'); },
    'doku-ansehen': (el) => { const d = (S.doku.liste || []).find((x) => x.id === el.dataset.id); if (d) dokuAnsehen(d); },
    'doku-oeffnen': async (el) => {
      const d = (S.doku.liste || []).find((x) => x.id === el.dataset.id); if (!d) return;
      toast('Wird geöffnet …', null, null, 'dezent');
      try {
        const f = await dokuDatei(d);
        const u = URL.createObjectURL(f);
        const w = window.open(u, '_blank');
        if (!w) { const l = document.createElement('a'); l.href = u; l.download = f.name; document.body.appendChild(l); l.click(); l.remove(); }
        setTimeout(() => URL.revokeObjectURL(u), 120000);
      } catch (e) { toast('Nicht möglich: ' + (e.message || e)); }
    },
    'doku-senden': async (el) => {
      const d = (S.doku.liste || []).find((x) => x.id === el.dataset.id); if (!d) return;
      toast('Wird vorbereitet …', null, null, 'dezent');
      try {
        const f = await dokuDatei(d);
        if (navigator.canShare && navigator.canShare({ files: [f] })) {
          try { await navigator.share({ files: [f], title: dokuName(d.name) }); } catch (e) { if (e.name !== 'AbortError') throw e; }
        } else {
          const u = URL.createObjectURL(f); const l = document.createElement('a'); l.href = u; l.download = f.name; document.body.appendChild(l); l.click(); l.remove();
          toast('Gespeichert. Teilen wird von diesem Browser nicht unterstützt.');
        }
      } catch (e) { toast('Nicht möglich: ' + (e.message || e)); }
    },
    'anl-sprung': (el, e) => { e.preventDefault(); const d = document.getElementById('anl-' + el.dataset.i); if (d) { d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'start' }); } },
    'taet-loeschen': async (el) => {
      const t = S.idx.taet[el.dataset.id]; if (!t) return;
      const tp = D().Taetigkeit_Personen.filter((x) => x.Taetigkeit_ID === t.ID);
      if (!(await frage('Tätigkeit „' + (t.Bemerkung || '') + '“ vom ' + lang(t.Datum) + ' löschen?' + (tp.some((x) => x.Uebermittelt_am) ? '\n\nAchtung: Sie wurde bereits als übermittelt vermerkt.' : '')))) return;
      const kopie = zeilenKopie('Taetigkeiten', [t]).concat(zeilenKopie('Taetigkeit_Personen', tp));
      tp.forEach((x) => aendern('Taetigkeit_Personen', { Taetigkeit_ID: x.Taetigkeit_ID, Nutzer_ID: x.Nutzer_ID }, 'delete'));
      aendern('Taetigkeiten', { ID: t.ID }, 'delete');
      S.modal = null; toast('Tätigkeit gelöscht.', 'Rückgängig', () => wiederherstellen(kopie)); render();
    },
    'aufgabe-loeschen': (el) => {
      const a = D().Aufgaben.find((x) => x.ID === el.dataset.id); if (!a) return;
      const kopie = zeilenKopie('Aufgaben', [a]); aendern('Aufgaben', { ID: a.ID }, 'delete'); S.modal = null; toast('Aufgabe gelöscht.', 'Rückgängig', () => wiederherstellen(kopie)); render();
    },
    'zut-entfernen': async (el) => {
      const z = D().Zuteilungen.find((x) => x.ID === el.dataset.zid); if (!z) return;
      const t = termin(z.Termin_ID);
      if (!(await frage('Zuteilung „' + (t ? terminName(t) + ' ' + lang(t.Beginn) : '') + '“ bei ' + name(person(z.Person_ID)) + ' entfernen?\n\nNur wenn sie falsch eingetragen wurde. Für verschobene oder verpasste Termine besser „Anderer Termin“ verwenden, dann bleibt die Geschichte erhalten.'))) return;
      const kopie = zeilenKopie('Zuteilungen', [z]); aendern('Zuteilungen', { ID: z.ID }, 'delete'); S.modal = null; toast('Zuteilung entfernt.', 'Rückgängig', () => wiederherstellen(kopie)); render();
    },
    'wieder-aufnehmen': async (el) => {
      const p = person(el.dataset.id); if (!p) return;
      if (!(await frage(name(p) + ' wieder in die Ausbildung aufnehmen?' + (p.Telefon ? '' : '\n\nDie Telefonnummer wurde beim Abschließen/Ausscheiden gelöscht – bitte danach unter „Bearbeiten“ neu eintragen.')))) return;
      aendern('Personen', { ID: p.ID, Status: p.Community_Eintritt ? 'In Ausbildung' : 'Interessent', Ende_am: '', Ende_Grund: '', Ende_Kommentar: '' });
      toast('Wieder aufgenommen.'); location.hash = '#/person/' + p.ID; render();
    },
    'erl-datum': (el) => { S.modal = { typ: 'erl-datum', eid: el.dataset.eid }; render(); },
    'uebermittelt-zurueck': async (el) => {
      const nid = el.dataset.id, n = S.idx.nutzer[nid];
      if (!(await frage('„Übermittelt“ für ' + (n ? n.Name : '') + ' im ' + MONATE[+S.monat.slice(5) - 1] + ' zurücknehmen?'))) return;
      D().Taetigkeit_Personen.filter((x) => x.Nutzer_ID === nid && x.Uebermittelt_am && S.idx.taet[x.Taetigkeit_ID] && String(S.idx.taet[x.Taetigkeit_ID].Datum).slice(0, 7) === S.monat)
        .forEach((x) => aendern('Taetigkeit_Personen', { Taetigkeit_ID: x.Taetigkeit_ID, Nutzer_ID: nid, Uebermittelt_am: '', Uebermittelt_von: '' }));
      toast('Zurückgenommen.'); render();
    },
    'zusage-setzen': (el) => {
      const ab = el.dataset.abend, pid = el.dataset.id;
      const alt = D().Zusagen.find((z) => z.Abend_ID === ab && z.Person_ID === pid);
      const jetzt2 = alt && (alt.Antwort === 'ja' || alt.Antwort === 'nein') ? alt.Antwort : '';
      const neu = jetzt2 === '' ? 'ja' : jetzt2 === 'ja' ? 'nein' : '';
      aendern('Zusagen', { ID: alt ? alt.ID : 'ZU-' + ab + '-' + pid, Abend_ID: ab, Person_ID: pid, Antwort: neu, Kommentar: neu ? 'eingetragen von ' + S.auth.ich.Name : '', Zeitpunkt: jetztIso() });
      render();
    },
    'termine-alle': () => { S.termineAlle = !S.termineAlle; render(); },
    'vorlage-bearbeiten': (el) => { S.modal = { typ: 'vorlage', anlass: el.dataset.anlass }; render(); },
    'vorlage-neu': () => { S.modal = { typ: 'vorlage-eigen' }; render(); },
    'vorlage-eigen': (el) => { S.modal = { typ: 'vorlage-eigen', id: el.dataset.id }; render(); },
    'vorlage-loeschen': async (el) => {
      const v = D().Vorlagen.find((x) => x.ID === el.dataset.id); if (!v || !(await frage('Vorlage „' + v.Anlass + '“ löschen?'))) return;
      aendern('Vorlagen', { ID: v.ID, Aktiv: 'nein' }); S.modal = null; toast('Vorlage gelöscht.', 'Rückgängig', () => { aendern('Vorlagen', { ID: v.ID, Aktiv: 'ja' }); render(); }); render();
    },
    baustein: (el) => {
      const ta = document.getElementById('vorlage-text') || document.getElementById('erinnern-text') || document.getElementById('teilen-text');
      if (!ta) return;
      const ein = '{' + el.dataset.k + '}';
      const a = ta.selectionStart != null ? ta.selectionStart : ta.value.length, b = ta.selectionEnd != null ? ta.selectionEnd : ta.value.length;
      ta.value = ta.value.slice(0, a) + ein + ta.value.slice(b);
      ta.focus(); ta.setSelectionRange(a + ein.length, a + ein.length);
      if (S.modal && S.modal.typ === 'vorlage-eigen') S.modal.text = ta.value;
    },
    'vorlage-standard': () => { const st = VORLAGEN_STANDARD.find((x) => x[1] === S.modal.anlass); const ta = document.querySelector('form[data-form="vorlage"] textarea'); if (ta && st) ta.value = st[2]; },
    'stunden-gemeinsam': (el) => { S.modal = { typ: 'stunden-gemeinsam', monat: el.dataset.monat || S.monat }; render(); },
    'termin-bearbeiten': (el) => { S.modal = { typ: 'termin', id: el.dataset.id }; render(); },
    'termin-entfernen': async (el) => {
      const t = termin(el.dataset.id);
      const n = zutVonTermin(t.ID).filter((z) => ['verschoben', 'verpasst'].indexOf(z.Ergebnis) < 0).length;
      if (!(await frage('Termin ' + t.Art + ' ' + lang(t.Beginn) + ' aus dem Katalog entfernen?' + (n ? ' ' + n + ' Zuteilung(en) bleiben bei den Personen erhalten.' : '')))) return;
      aendern('Termine', { ID: t.ID, Aktiv: 'nein' }); S.modal = null; toast('Entfernt.', 'Rückgängig', () => { aendern('Termine', { ID: t.ID, Aktiv: 'ja' }); render(); }); render();
    },
    'nutzer-neu': () => { S.modal = { typ: 'nutzer-neu' }; render(); },
    'abw-bearbeiten': (el) => { S.modal = { typ: 'abwesenheit', id: el.dataset.id }; render(); },
    'abw-entfernen': (el) => {
      const p = person(el.dataset.id); if (!p) return;
      const alt = { ID: p.ID, Abwesend_von: p.Abwesend_von || '', Abwesend_bis: p.Abwesend_bis || '', Abwesend_Grund: p.Abwesend_Grund || '' };
      aendern('Personen', { ID: p.ID, Abwesend_von: '', Abwesend_bis: '', Abwesend_Grund: '' }); S.modal = null;
      toast('Abwesenheit entfernt.', 'Rückgängig', () => { aendern('Personen', alt); render(); }); render();
    },
    'abw-leeren': (el) => { const f = el.closest('form'); ['Abwesend_von', 'Abwesend_bis', 'Abwesend_Grund'].forEach((k) => { if (f[k]) f[k].value = ''; }); el.remove(); },
    'nutzer-rolle': (el) => { S.modal = { typ: 'nutzer-rolle', id: el.dataset.id }; render(); },
    'ios-weiter': () => { S.iosWeiter = true; render(); },
    einladen: async (el) => { await einladungHolen({ nutzerId: el.dataset.id }); },
    sperren: async (el) => {
      const n = S.idx.nutzer[el.dataset.id];
      if (!(await frage(n.Name + ' sperren? Alle Geräte dieser Person verlieren sofort den Zugang.'))) return;
      try { const r = await api({ action: 'nutzer_sperren', key: S.auth.key, nutzerId: n.ID }); if (!r.ok) throw new Error(r.fehler); toast(n.Name + ' gesperrt.'); abgleich(); } catch (e) { toast('Nicht möglich: ' + e.message); }
    },
    'nutzer-loeschen': async (el) => {
      const n = S.idx.nutzer[el.dataset.id];
      if (!(await frage(n.Name + ' endgültig löschen? Der Zugang endet sofort. Bereits eingetragene Stunden bleiben in Nachweisen erhalten.'))) return;
      try { const r = await api({ action: 'nutzer_loeschen', key: S.auth.key, nutzerId: n.ID }); if (!r.ok) throw new Error(r.fehler); S.einladungLink = null; toast(n.Name + ' gelöscht.'); abgleich(); } catch (e) { toast('Nicht möglich: ' + e.message); }
    },
    kopieren: (el) => { try { navigator.clipboard.writeText(el.dataset.text); toast('Link kopiert.'); } catch (e) { toast('Kopieren nicht möglich.'); } },
    'fehler-leeren': () => { S.fehlerOps = []; speichere(LS.fehler, []); render(); },
    plan: (el) => { const p = person(el.dataset.id); S.modal = { typ: 'erinnern', id: p.ID, text: planText(p), titel: 'Plan an ' + p.Vorname, anlass: 'Ausbildungsplan' }; render(); },
    themenplan: () => {
      const ab = D().Uebungsabende.filter((a) => a.Datum >= heute()).sort((a, b) => a.Datum.localeCompare(b.Datum)).slice(0, 10);
      const text = ab.length ? 'Übungen der nächsten Wochen:\n\n' + ab.map((a) => '• ' + abendText(a) + (a.Thema ? '\n   ' + a.Thema : '')).join('\n') + '\n\nZu- und Absagen jeweils über den Link in der Einladung.' : 'Noch keine Übungen geplant.';
      S.modal = { typ: 'teilen', titel: 'Themenplan teilen', text: text }; render();
    },
    zusagen: (el) => { S.modal = { typ: 'zusagen', id: el.dataset.id }; render(); linkInsFenster('zusagen', el.dataset.id, 'zusage'); },
    qr: (el) => { S.modal = { typ: 'qr', id: el.dataset.id }; render(); linkInsFenster('qr', el.dataset.id, 'qr'); },
    'link-teilen': (el) => textTeilen('Check-in Übung: ' + el.dataset.link),
    'teilen-wa': () => { const t = document.getElementById('teilen-text').value; window.open('https://wa.me/?text=' + encodeURIComponent(t), '_blank'); if (S.modal && S.modal.typ === 'zusagen') { erinnertVermerken(S.modal.id); render(); } },
    'teilen-system': () => { textTeilen(document.getElementById('teilen-text').value); if (S.modal && S.modal.typ === 'zusagen') { erinnertVermerken(S.modal.id); render(); } },
    bestaetigen: (el) => { aendern('Anwesenheiten', { ID: el.dataset.wid, Bestaetigt_von: S.auth.ich.Name }); render(); },
    'alle-bestaetigen': (el) => {
      const offen = anwVonAbend(el.dataset.id).filter((w) => w.Quelle === 'QR-Check-in' && !w.Bestaetigt_von);
      if (offen.length) aendernMehrere(offen.map((w) => ['Anwesenheiten', { ID: w.ID, Bestaetigt_von: S.auth.ich.Name }]));
      toast('Bestätigt.'); render();
    },
    'pdf-abend': (el) => {
      const a = S.idx.abend[el.dataset.id];
      pdfTeilen({ action: 'pdf_abend', abendId: a.ID }, 'Anwesenheitsliste ' + lang(a.Datum), () => aendern('Uebungsabende', { ID: a.ID, Exportiert_am: heute(), Exportiert_von: S.auth.ich.Name }));
    },
    'pdf-stunden': (el) => pdfStundenTeilen(el.dataset.id.split(','), el.dataset.monat || S.monat),
    'versendet-ja': () => { const f = S.modal && S.modal.danach; S.modal = null; if (f) f(); toast('Als versendet vermerkt.'); render(); },
    'csv-anwesenheit': () => csvAnwesenheit(),
    'bericht-pdf': (el) => { const j = el.dataset.jahr; pdfTeilen({ action: 'pdf_bericht', titel: 'Jahresbericht Volontäre ' + j, html: berichtHtml(j, berichtDaten(j)) }, 'Jahresbericht ' + j); },
    // öffentliche Seiten
    'pub-neu': () => pubLaden(),
    'pub-wahl': (el) => {
      const P = S.pub, ich = lade(LS_PUB, null);
      P.personId = el.dataset.id; P.zfFehler = ''; P.merken = true;
      P.ziffern = ich && ich.id === P.personId && ich.ziffern ? ich.ziffern : '';
      window.scrollTo(0, 0);
      // Gemerkte Ziffern: gleich prüfen und direkt zur Unterschrift
      if (P.ziffern) { P.schritt = 'pruefen'; render(); pubZiffernPruefen(); return; }
      P.schritt = 'ziffern'; render(); const f = document.getElementById('pub-ziffern'); if (f) f.focus();
    },
    'pub-zurueck': () => { S.pub.schritt = 'name'; render(); },
    'pub-checkin': async (el) => {
      const c = document.getElementById('sig'); if (!c || !c._gezeichnet) return;
      el.disabled = true; el.textContent = 'Wird gesendet …';
      try {
        const r = await apiGeduldig({ action: 'checkin', token: S.pub.token, personId: S.pub.personId, ziffern: S.pub.ziffern, dataUrl: signaturDaten(c) });
        if (!r.ok) {
          if (['abgelaufen', 'abgeschlossen', 'ungueltig'].indexOf(r.fehler) >= 0) { S.pub.status = 'fehler'; S.pub.fehler = r.fehler; render(); }
          else if (r.ziffern) { S.pub.schritt = 'ziffern'; S.pub.zfFehler = r.fehler; S.pub.ziffern = ''; render(); }
          else { toast(r.meldung || r.fehler); el.disabled = false; el.textContent = 'Absenden'; }
          return;
        }
        if (S.pub.merken === false) localStorage.removeItem(LS_PUB);
        else speichere(LS_PUB, { id: S.pub.personId, ziffern: S.pub.ziffern });
        S.pub.vorname = r.vorname; S.pub.schritt = 'fertig'; render();
      } catch (e) { toast('Keine Verbindung. Bitte erneut versuchen.'); el.disabled = false; el.textContent = 'Absenden'; }
    },
    'pub-person': (el) => { S.pub.personId = el.dataset.id; S.pub.ziffern = ''; render(); const f = document.getElementById('pub-ziffern'); if (f) f.focus(); },
    'pub-person-weg': () => { S.pub.personId = ''; render(); },
    'pub-antwort': (el) => { S.pub.antwort = el.dataset.a; render(); },
    'pub-aendern': () => { S.pub.schritt = 'wieder'; S.pub.daten.meine = { antwort: S.pub.antwort }; render(); },
    'pub-anderer': () => { localStorage.removeItem(LS_PUB); Object.assign(S.pub, { personId: '', ziffern: '', antwort: '', kommentar: '', schritt: 'form' }); render(); },
    'pub-senden': async () => {
      const P = S.pub;
      if (!P.personId) { toast('Bitte zuerst deinen Namen wählen.'); return; }
      if (!/^\d{3}$/.test(P.ziffern)) { toast('Bitte die letzten 3 Ziffern deiner Handynummer eingeben.'); return; }
      if (!P.antwort) { toast('Bitte „Ich komme“ oder „Ich komme nicht“ wählen.'); return; }
      P.senden = true; render();
      try {
        const r = await apiGeduldig({ action: 'zusage', token: P.token, personId: P.personId, ziffern: P.ziffern, antwort: P.antwort, kommentar: P.kommentar });
        P.senden = false;
        if (!r.ok) { if (['abgelaufen', 'ungueltig'].indexOf(r.fehler) >= 0) { P.status = 'fehler'; P.fehler = r.fehler; } else toast(r.meldung || r.fehler); render(); return; }
        speichere(LS_PUB, { id: P.personId, ziffern: P.ziffern });
        P.vorname = r.vorname; P.schritt = 'danke'; P.daten.meine = { antwort: P.antwort, kommentar: P.kommentar, zeitpunkt: jetztIso() }; render();
      } catch (e) { P.senden = false; toast('Keine Verbindung. Bitte erneut versuchen.'); render(); }
    },
  };

  async function einstellungenSpeichern(werte) {
    if (!navigator.onLine) { toast('Dafür braucht es Internet.'); return; }
    try {
      const r = await api({ action: 'einstellungen_setzen', key: S.auth.key, werte: werte });
      if (!r.ok) throw new Error(r.fehler);
      if (S.server) { S.server.Einstellungen = S.server.Einstellungen || []; Object.keys(werte).forEach((k) => { const e = S.server.Einstellungen.find((x) => x.Schluessel === k); if (e) e.Wert = werte[k]; else S.server.Einstellungen.push({ Schluessel: k, Wert: werte[k] }); }); }
      aufbauen(); toast('Gespeichert.'); render(); abgleich();
    } catch (e) { toast('Nicht möglich: ' + (e.message || e)); }
  }
  async function einladungHolen(body) {
    if (!navigator.onLine) { toast('Dafür braucht es Internet.'); return; }
    try {
      toast('Einladung wird erstellt …');
      const r = await api(Object.assign({ action: 'einladung_erstellen', key: S.auth.key }, body));
      if (!r.ok) throw new Error(r.fehler);
      S.einladungLink = r; S.modal = null; const t = document.querySelector('.toast'); if (t) t.remove(); render(); abgleich();
    } catch (e) { toast('Nicht möglich: ' + e.message); }
  }

  const FORMULAR = {
    'einst-eri': (f) => {
      const t = S.modal && S.modal.t, werte = {};
      Object.keys(eriStandard()).forEach((k) => { if (f.has(k)) werte[k] = String(f.get(k)); });
      if (t && t !== 'morgen') { const r = pushRegeln(); r[t] = f.getAll('rolle'); werte.Push_Regeln = JSON.stringify(r); }
      S.modal = null;
      einstellungenSpeichern(werte);
      return false;
    },
    'angemeldet-wann': (f) => {
      const z = D().Zuteilungen.find((x) => x.ID === S.modal.zid); if (!z) return;
      const extra = spaetLesen(f); if (!extra) return false;
      const t = termin(z.Termin_ID);
      aendern('Zuteilungen', Object.assign({ ID: z.ID, Ergebnis: 'offen', Angemeldet_am: extra.Angemeldet_am || heute() }, extra));
      toast((t ? t.Art : 'Termin') + ': ' + (extra.Nachmeldung === 'ja' ? 'Nachmeldung, angemeldet heute' : 'angemeldet am ' + lang(extra.Angemeldet_am)), null, null, 'dezent');
    },
    'team-da': (f) => {
      const a = S.idx.abend[S.modal.id]; if (!a) return;
      const team = kursleiterIds(a).concat(f.getAll('team').map(String)).filter((x, i, l) => x && l.indexOf(x) === i);
      abendAbschliessen(a.ID, team.join(','));
      return false;
    },
    'pub-ziffern': () => { pubZiffernWeiter(); return false; },
    abwesenheit: (f) => {
      const v = String(f.get('Abwesend_von') || ''), b = String(f.get('Abwesend_bis') || '');
      if (b < v) { toast('„bis“ liegt vor „von“.'); return false; }
      aendern('Personen', { ID: S.modal.id, Abwesend_von: v, Abwesend_bis: b, Abwesend_Grund: String(f.get('Abwesend_Grund') || '').trim() }); toast('Gespeichert.');
    },
    person: (f) => {
      const m = S.modal;
      const row = { ID: m.id || uid('P') };
      ['Vorname', 'Nachname', 'Telefon', 'Bemerkung_kurz', 'Bemerkung', 'Dienstnummer', 'Community_Eintritt', 'Daten_weitergeleitet', 'Abwesend_von', 'Abwesend_bis', 'Abwesend_Grund', 'Status', 'Ende_am', 'Ende_Grund', 'Ende_Kommentar'].forEach((k) => { if (f.has(k)) row[k] = String(f.get(k)).trim(); });
      if (!row.Vorname || !row.Nachname) { toast('Bitte Vor- und Nachname angeben.'); return false; }
      if (f.has('Telefon')) { const tel = telFormat(f.get('Tel_Land'), f.get('Telefon')); if (!tel.ok) { toast(tel.fehler); return false; } row.Telefon = tel.wert; }
      const nameKey = (row.Vorname + ' ' + row.Nachname).toLowerCase().replace(/\s+/g, ' ');
      const doppelt = D().Personen.find((x) => x.ID !== m.id && name(x).toLowerCase().replace(/\s+/g, ' ').trim() === nameKey);
      if (doppelt && m.dupOk !== nameKey) { m.dupOk = nameKey; toast('Es gibt schon „' + name(doppelt) + '“ (' + doppelt.Status + '). Nochmal „Speichern“ tippen, um trotzdem zu speichern.'); return false; }
      if (m.id && row.Status === 'In Ausbildung' && person(m.id).Status === 'Interessent' && !row.Community_Eintritt) row.Community_Eintritt = heute();
      if (row.Abwesend_von && row.Abwesend_bis && row.Abwesend_bis < row.Abwesend_von) { toast('„bis“ liegt vor „von“.'); return false; }
      if (!!row.Abwesend_von !== !!row.Abwesend_bis) { toast('Für die Abwesenheit bitte „von“ und „bis“ angeben – oder beide leeren.'); return false; }
      if (!row.Abwesend_von && 'Abwesend_Grund' in row) row.Abwesend_Grund = '';
      if (!m.id && row.Status === 'In Ausbildung') row.Community_Eintritt = heute();
      if (m.id) { const alt = person(m.id); Object.keys(row).forEach((k) => { if (k !== 'ID' && String(alt[k] || '') === row[k]) delete row[k]; }); }
      aendern('Personen', row);
      if (!m.id) location.hash = '#/person/' + row.ID;
      toast('Gespeichert.');
    },
    'fwko-erinnern': (f) => {
      const text = String(f.get('text') || '').trim(), n = telefonWa(fwkoTelefon());
      window.open('https://wa.me/' + (n || '') + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    },
    'einst-fwko': (f) => {
      const r = telFormat(f.get('Tel_Land'), f.get('Telefon'));
      if (!r.ok) { toast(r.fehler); return false; }
      if (S.modal && S.modal.typ === 'fwko-nummer') S.modal = null; // seit 0.23.0 im Fenster
      einstellungenSpeichern({ FWKO_Telefon: r.wert });
      return false;
    },
    community: (f) => { aendern('Personen', { ID: S.modal.id, Status: 'In Ausbildung', Community_Eintritt: f.get('datum') }); toast('Status: In Ausbildung'); },
    abschliessen: (f) => { aendern('Personen', { ID: S.modal.id, Status: 'Abgeschlossen', Ende_am: f.get('datum'), Telefon: '' }); toast('Abgeschlossen. Glückwunsch!'); },
    ausscheiden: (f) => {
      const grund = f.get('grund'), k = String(f.get('kommentar')).trim();
      if (grund === 'Sonstiges' && !k) { toast('Bei „Sonstiges“ bitte einen Kommentar angeben.'); return false; }
      aendern('Personen', { ID: S.modal.id, Status: 'Ausgeschieden', Ende_am: f.get('datum'), Ende_Grund: grund, Ende_Kommentar: k, Telefon: '' });
      toast('In die Historie verschoben.');
    },
    zuteilen: (f) => {
      const tid = f.get('termin'); if (!tid) { toast('Bitte einen Termin wählen.'); return false; }
      const p = person(S.modal.id), art = S.modal.art, t = termin(tid);
      const stand = terminStand(p, art);
      // Seit 0.17.0: nach dem Anmeldeschluss „rechtzeitig angemeldet (nachgetragen)“ oder „Nachmeldung“
      let extra = { Nachmeldung: 'nein' };
      // Seit 0.24.0: Termin schon vorbei (nur Admin) → nachgetragen mit Ergebnis, keine Erinnerung
      const vorbei = !!(t.Beginn && t.Beginn < heute());
      if (vorbei) {
        if (!istAdmin()) { toast('Vergangene Termine trägt nur der Admin nach.'); return false; }
        const erg = String(f.get('nachtrag') || '');
        if (nachtragOpts(art).indexOf(erg) < 0) { toast('Bitte wählen, wie es ausgegangen ist.'); return false; }
        const am = t.Anmeldeschluss && t.Anmeldeschluss <= t.Beginn ? t.Anmeldeschluss : t.Beginn;
        extra = { Nachmeldung: 'nein', Angemeldet_am: am, Ergebnis: erg, Bemerkung: 'nachgetragen' };
      } else if (t.Anmeldeschluss && t.Anmeldeschluss < heute()) { extra = spaetLesen(f); if (!extra) return false; }
      const angText = vorbei ? ' · ' + STATUS_TEXT[extra.Ergebnis] + ' (nachgetragen)' : extra.Angemeldet_am ? ' · angemeldet am ' + lang(extra.Angemeldet_am) : extra.Nachmeldung === 'ja' ? ' · Nachmeldung' : '';
      const alt = f.get('alt');
      if (stand.zut && alt === 'ersetzen') {
        aendern('Zuteilungen', Object.assign({ ID: stand.zut.ID, Termin_ID: tid, Ergebnis: 'offen' }, extra));
        toast(art + ': Termin ersetzt' + angText + '.');
        return;
      }
      if (stand.zut) aendern('Zuteilungen', { ID: stand.zut.ID, Ergebnis: alt || (termin(stand.zut.Termin_ID).Beginn < heute() ? 'verpasst' : 'verschoben') });
      const nb = art === 'Prüfung' ? zutFuer(p.ID, 'Prüfung').filter((z) => z.Ergebnis === 'nicht bestanden').length : 0;
      if (nb >= 3) { toast('Höchstens 3 Antritte.'); return false; }
      aendern('Zuteilungen', Object.assign({ ID: uid('Z'), Person_ID: p.ID, Termin_ID: tid, Antritt: String(nb + 1), Ergebnis: 'offen' }, extra));
      toast(art + ' zugeteilt' + angText + '.');
    },
    abend: (f) => {
      const row = { ID: S.modal.id || uid('A') };
      ['Datum', 'Von', 'Bis', 'Thema', 'Kursleiter'].forEach((k) => { row[k] = String(f.get(k) || ''); });
      if (row.Von && row.Bis && minuten(row.Bis) <= minuten(row.Von)) { toast('„bis“ liegt vor „von“.'); return false; }
      row.Team = f.getAll('team').join(',');
      aendern('Uebungsabende', row);
      if (!S.modal.id) location.hash = '#/abend/' + row.ID;
    },
    zeit: (f) => { aendern('Anwesenheiten', { ID: S.modal.wid, Von_abweichend: f.get('Von_abweichend'), Bis_abweichend: f.get('Bis_abweichend') }); },
    taet: (f) => {
      const wer = f.getAll('wer');
      if (!wer.length) { toast('Bitte mindestens eine Person wählen.'); return false; }
      const std = zahl(f.get('Stunden'));
      if (!(std > 0) || std > 24) { toast('Die Stunden müssen zwischen 0 und 24 liegen.'); return false; }
      if (!String(f.get('Bemerkung') || '').trim()) { toast('Bitte angeben, was gemacht wurde.'); return false; }
      const id = S.modal.id || uid('TA');
      aendern('Taetigkeiten', { ID: id, Datum: f.get('Datum'), Von: f.get('Von'), Bis: f.get('Bis'), Stunden: zahl(f.get('Stunden')), Bemerkung: String(f.get('Bemerkung')).trim() });
      const bisher = D().Taetigkeit_Personen.filter((x) => x.Taetigkeit_ID === id).map((x) => x.Nutzer_ID);
      wer.forEach((n) => { if (bisher.indexOf(n) < 0) aendern('Taetigkeit_Personen', { Taetigkeit_ID: id, Nutzer_ID: n }); });
      bisher.forEach((n) => { if (wer.indexOf(n) < 0) aendern('Taetigkeit_Personen', { Taetigkeit_ID: id, Nutzer_ID: n }, 'delete'); });
      S.monat = String(f.get('Datum')).slice(0, 7);
      toast('Gespeichert.');
    },
    aufgabe: (f) => {
      const row = { Titel: String(f.get('Titel')).trim(), Beschreibung: String(f.get('Beschreibung') || '').trim(), An_Nutzer: f.get('An_Nutzer') || S.auth.ich.ID, Faellig_am: f.get('Faellig_am') || '', Abend_ID: f.get('Abend_ID') || '' };
      if (S.modal.id) {
        const alt = D().Aufgaben.find((x) => x.ID === S.modal.id);
        Object.keys(row).forEach((k) => { if (String(alt[k] || '') === String(row[k])) delete row[k]; });
        if (!Object.keys(row).length) return;
        row.ID = S.modal.id; aendern('Aufgaben', row); toast('Aufgabe geändert.');
      } else {
        row.ID = uid('AU'); row.Von_Nutzer = S.auth.ich.ID; aendern('Aufgaben', row);
        if (S.modal.bereich) { S.aufgBereich = aufgBereich(row); speichere('volo.aufg.reiter', S.aufgBereich); } // neue Aufgabe im passenden Reiter zeigen
        toast(row.An_Nutzer === S.auth.ich.ID ? 'Aufgabe angelegt.' : 'Aufgabe an ' + nutzerName(row.An_Nutzer) + ' vergeben.');
      }
    },
    termin: (f) => {
      const id = S.modal.id;
      const row = { ID: id || uid('TM') };
      if (!id) row.Aktiv = 'ja';
      ['Art', 'Variante', 'Beginn', 'Ende', 'Anmeldeschluss', 'Ort', 'Bemerkung'].forEach((k) => { row[k] = String(f.get(k) || '').trim(); });
      if (!row.Ende) row.Ende = row.Beginn;
      if (row.Ende < row.Beginn) { toast('Das Ende liegt vor dem Beginn.'); return false; }
      if (row.Anmeldeschluss && row.Anmeldeschluss > row.Beginn) { toast('Der Anmeldeschluss liegt nach dem Beginn.'); return false; }
      if (id) { const alt = termin(id); Object.keys(row).forEach((k) => { if (k !== 'ID' && String(alt[k] || '') === row[k]) delete row[k]; }); if (Object.keys(row).length === 1) return; }
      aendern('Termine', row); toast(id ? 'Termin geändert.' : 'Termin angelegt.');
    },
    'nutzer-neu': (f) => {
      const nm = (String(f.get('vorname') || '').trim() + ' ' + String(f.get('nachname') || '').trim()).replace(/\s+/g, ' ').trim();
      if (!String(f.get('vorname') || '').trim() || !String(f.get('nachname') || '').trim()) { toast('Bitte Vor- und Nachname angeben.'); return false; }
      if (D().Nutzer.some((n) => n.Aktiv !== 'geloescht' && String(n.Name).toLowerCase() === nm.toLowerCase())) { toast('Den Namen „' + nm + '“ gibt es schon. Bitte unterscheidbar machen.'); return false; }
      einladungHolen({ name: nm, rolle: f.get('rolle') }); return false;
    },
    'einst-push': (f) => {
      const r = {}; PUSH_THEMEN.forEach((t) => { r[t[0]] = f.getAll(t[0]); });
      einstellungenSpeichern({ Erinnerung_Uhrzeit: String(f.get('Erinnerung_Uhrzeit')), Push_Regeln: JSON.stringify(r) });
      return false;
    },
    'einst-uebungen': (f) => {
      const v = String(f.get('Uebungsabend_Von')), b = String(f.get('Uebungsabend_Bis')), t = Math.round(zahl(f.get('Export_nicht_versendet_Tage')));
      if (minuten(b) <= minuten(v)) { toast('„bis“ liegt vor „von“.'); return false; }
      if (!(t >= 1 && t <= 30)) { toast('Die Tage müssen zwischen 1 und 30 liegen.'); return false; }
      einstellungenSpeichern({ Uebungsabend_Von: v, Uebungsabend_Bis: b, Export_nicht_versendet_Tage: String(t) });
      return false;
    },
    'nutzer-name': (f) => {
      const n = S.idx.nutzer[S.modal.id];
      const v = String(f.get('vorname') || '').trim(), nn = String(f.get('nachname') || '').trim();
      if (!v || !nn) { toast('Bitte Vor- und Nachname angeben.'); return false; }
      const nm = (v + ' ' + nn).replace(/\s+/g, ' ');
      if (nm === n.Name) return;
      if (D().Nutzer.some((x) => x.ID !== n.ID && x.Aktiv !== 'geloescht' && String(x.Name).toLowerCase() === nm.toLowerCase())) { toast('Den Namen „' + nm + '“ gibt es schon. Bitte unterscheidbar machen.'); return false; }
      if (!navigator.onLine) { toast('Dafür braucht es Internet.'); return false; }
      const alt = n.Name;
      api({ action: 'nutzer_name', key: S.auth.key, nutzerId: n.ID, name: nm })
        .then((r) => { if (!r.ok) throw new Error(r.fehler); toast('Name geändert: ' + nm + (r.uebungen ? ' (auch in ' + r.uebungen + ' Übung' + (r.uebungen > 1 ? 'en' : '') + ')' : '') + '.'); if (n.ID === S.auth.ich.ID) { S.auth.ich.Name = nm; speichere(LS.auth, S.auth); } abgleich(); })
        .catch((e) => { n.Name = alt; toast('Nicht möglich: ' + (e.message || e)); render(); });
      n.Name = nm;
    },
    'nutzer-rolle': (f) => {
      const n = S.idx.nutzer[S.modal.id], rolle = f.get('rolle');
      if (!rolle || rolle === n.Rolle) return;
      if (!navigator.onLine) { toast('Dafür braucht es Internet.'); return false; }
      api({ action: 'nutzer_rolle', key: S.auth.key, nutzerId: n.ID, rolle: rolle })
        .then((r) => { if (!r.ok) throw new Error(r.fehler); toast(n.Name + ' ist jetzt ' + rolle + '.'); abgleich(); })
        .catch((e) => { toast('Nicht möglich: ' + (e.message || e)); abgleich(); });
      n.Rolle = rolle;
    },
    code: (f) => {
      const c = String(f.get('code') || '').toLowerCase().replace(/.*einladung=/, '').replace(/[^a-z0-9]/g, '');
      if (c.length < 8) { toast('Bitte den ganzen Code eingeben.'); return false; }
      S.einladung = c; S.pinErst = ''; S.pinEingabe = '';
    },
    'vorlage-eigen': (f) => {
      const anlass = String(f.get('Anlass') || '').trim(), text = String(f.get('Text') || '').trim(), kat = String(f.get('Kategorie') || 'person');
      if (!anlass) { toast('Bitte einen Namen für die Vorlage angeben.'); return false; }
      if (!text) { toast('Der Text darf nicht leer sein.'); return false; }
      if (VORLAGEN_STANDARD.some((x) => x[1] === anlass) || D().Vorlagen.some((x) => x.Anlass === anlass && x.ID !== S.modal.id && x.Aktiv !== 'nein')) { toast('Diesen Namen gibt es schon. Bitte einen anderen wählen.'); return false; }
      aendern('Vorlagen', { ID: S.modal.id || uid('VO'), Anlass: anlass, Text: text, Kategorie: kat, Aktiv: 'ja' });
      toast('Vorlage gespeichert.');
    },
    'erl-datum': (f) => {
      const dt = String(f.get('datum') || '');
      if (!dt || dt > heute()) { toast('Bitte ein Datum bis heute wählen.'); return false; }
      aendern('Erledigungen', { ID: S.modal.eid, Erledigt_am: dt }); toast('Datum geändert.');
    },
    vorlage: (f) => {
      const anlass = S.modal.anlass, text = String(f.get('Text') || '').trim();
      if (!text) { toast('Der Text darf nicht leer sein.'); return false; }
      const v = D().Vorlagen.find((x) => x.Anlass === anlass);
      const st = VORLAGEN_STANDARD.find((x) => x[1] === anlass);
      aendern('Vorlagen', v ? { ID: v.ID, Text: text } : { ID: st[0], Anlass: anlass, Text: text, Aktiv: 'ja' });
      toast('Vorlage gespeichert.');
    },
    'stunden-gemeinsam': (f) => {
      const ids = f.getAll('wer');
      if (!ids.length) { toast('Bitte mindestens eine Person wählen.'); return false; }
      pdfStundenTeilen(ids, S.modal.monat);
      return false;
    },
  };

  // ── Ereignisse ──────────────────────────────────────────────
  $app.addEventListener('click', (e) => {
    const tip = e.target.closest && e.target.closest('[data-tip]');
    if (tip) { tipZeigen(tip, e.clientX, e.clientY); return; }
    tipWeg();
    const el = e.target.closest('[data-act]');
    if (!el || !$app.contains(el)) return;
    const fn = AKTION[el.dataset.act];
    if (!fn) return;
    if (el.tagName === 'A' && el.getAttribute('href') === '#') e.preventDefault();
    fn(el, e);
  });
  $app.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.getAttribute && e.target.getAttribute('role') === 'button') { e.preventDefault(); e.target.click(); }
  });
  // Doppeltipp auf „Speichern“: der zweite Tipp darf nicht auf dem Element darunter landen
document.addEventListener('click', (e) => { if (S.klickSperre && Date.now() < S.klickSperre) { e.preventDefault(); e.stopPropagation(); } }, true);
$app.addEventListener('submit', (e) => {
    const form = e.target.closest('[data-form]');
    if (!form) return;
    e.preventDefault();
    const fn = FORMULAR[form.dataset.form];
    const ergebnis = fn ? fn(new FormData(form)) : false;
    // Bei einem Hinweis (Rückgabe false) bleibt das Formular mit allen Eingaben stehen
    if (ergebnis === false) return;
    if (S.modal) S.klickSperre = Date.now() + 300; // nur wenn ein Fenster zugeht
    S.modal = null;
    render();
  });
  $app.addEventListener('input', (e) => {
    if (e.target.id === 'suche') {
      S.filter.suche = e.target.value;
      const l = document.getElementById('liste'); if (l) l.innerHTML = listeHtml();
    } else if (e.target.id === 'verlauf-suche') {
      S.verlaufFilter = e.target.value;
      const l = document.getElementById('verlauf-liste');
      if (l) { const q = S.verlaufFilter.toLowerCase(); let liste = S.queue.map(opAlsProtokoll).concat(D().Protokoll); if (q) liste = liste.filter((x) => (datensatzName(x) + ' ' + x.Nutzer + ' ' + x.Feld + ' ' + x.Neu + ' ' + x.Alt).toLowerCase().indexOf(q) >= 0); l.innerHTML = verlaufListe(liste, 150); }
    } else if (e.target.id === 'pub-ziffern') {
      // Wer die ganze Nummer eintippt oder einfügt, bekommt automatisch die letzten 3 Ziffern
      e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(-3); S.pub.ziffern = e.target.value;
    } else if (e.target.id === 'pub-kommentar') {
      S.pub.kommentar = e.target.value;
    } else if (e.target.id === 'glob-suche') {
      S.suche = e.target.value; const l = document.getElementById('such-liste'); if (l) l.innerHTML = sucheHtml(S.suche);
    } else if (e.target.id === 'tel-nr') {
      const f = e.target.form, v = document.getElementById('tel-vorschau'), k = f.Tel_Land.value, roh = e.target.value;
      if (k !== 'XX' && !/^\s*(\+|00)/.test(roh) && e.inputType !== 'deleteContentBackward') { const neu = telGruppen(k, telNational(k, roh)); if (neu !== roh) e.target.value = neu; }
      if (v) v.textContent = telVorschau(k, e.target.value);
    } else if (e.target.id === 'kursleiter') {
      const n = D().Nutzer.find((x) => x.Name === e.target.value), f = e.target.form;
      if (n && f) f.querySelectorAll('input[name="team"]').forEach((c) => { if (c.value === n.ID) c.checked = true; });
    } else if (e.target.id === 'anl-suche') {
      S.anlSuche = e.target.value; const c = document.getElementById('anl-inhalt'); if (c) c.innerHTML = anleitungHtml(S.anlSuche.toLowerCase());
    } else if (e.target.id === 'erinnern-text' && S.modal) {
      S.modal.text = e.target.value;
    } else if (e.target.id === 'teilen-text' && S.modal) {
      S.modal.text = e.target.value;
    } else if (e.target.hasAttribute && e.target.hasAttribute('data-calc')) {
      const f = e.target.form;
      const v = minuten(f.Von.value), b = minuten(f.Bis.value);
      if (v !== null && b !== null && b > v) f.Stunden.value = String(Math.round((b - v) / 15) / 4).replace('.', ',');
    }
  });
  // Scrollposition je Seite merken: Zurück zur Liste landet wieder an derselben Stelle
  const scrollStand = {};
  let aktHash = location.hash;
  // Eigener Verlauf: „Zurück“ führt immer dorthin, wo man vorher war
  const navStapel = [location.hash];
  window.addEventListener('scroll', () => { if (!S.modal && location.hash === aktHash) scrollStand[aktHash] = window.scrollY; }, { passive: true });
  document.addEventListener('click', (e) => { const l = e.target.closest && e.target.closest('a[href^="#/"]'); if (l && location.hash === aktHash) scrollStand[aktHash] = window.scrollY; }, true);
  window.addEventListener('hashchange', () => {
    if (S.zielSuche) { clearTimeout(S.zielSuche.timer); S.zielSuche = null; }
    if (S.abendAuswahl && !/^#\/abend\/?$/.test(location.hash)) S.abendAuswahl = null;
    if (/^#\/aufgaben/.test(location.hash)) S.aufgEinstieg = true;
    const pb = pubAus(location.hash);
    if (pb) { S.pub = pb; S.modal = null; pubLaden(); return; }
    const ein = location.hash.match(/einladung=([a-z0-9]+)/i);
    if (ein) {
      if (!S.auth) { S.einladung = ein[1]; S.pinErst = ''; S.pinEingabe = ''; render(); return; }
      toast('Dieses Handy ist schon angemeldet.'); history.replaceState(null, '', location.pathname + '#/aktuell');
    }
    if (S.pub) { S.pub = null; }
    aktHash = location.hash;
    if (navStapel.length > 1 && navStapel[navStapel.length - 2] === location.hash) navStapel.pop();
    else if (navStapel[navStapel.length - 1] !== location.hash) navStapel.push(location.hash);
    if (navStapel.length > 50) navStapel.splice(0, navStapel.length - 50);
    S.modal = null; render();
    const detail = /^#\/(person|abend)\/./.test(location.hash);
    window.scrollTo(0, detail ? 0 : (scrollStand[location.hash] || 0));
  });
  // Langes Drücken auf eine Übung startet die Mehrfachauswahl
  let lpTimer = null, lpStart = null, lpGefeuert = false;
  document.addEventListener('pointerdown', (e) => {
    const el = e.target.closest && e.target.closest('[data-lang]');
    if (!el || !kannSchreiben('uebung')) return;
    lpStart = { x: e.clientX, y: e.clientY };
    clearTimeout(lpTimer);
    lpTimer = setTimeout(() => {
      lpGefeuert = true;
      if (navigator.vibrate) navigator.vibrate(30);
      S.abendAuswahl = new Set([el.dataset.lang]); render();
    }, 550);
  }, { passive: true });
  const lpAbbruch = () => clearTimeout(lpTimer);
  document.addEventListener('pointerup', lpAbbruch, { passive: true });
  document.addEventListener('pointercancel', lpAbbruch, { passive: true });
  document.addEventListener('pointermove', (e) => { if (lpStart && Math.hypot(e.clientX - lpStart.x, e.clientY - lpStart.y) > 10) clearTimeout(lpTimer); }, { passive: true });
  document.addEventListener('click', (e) => { if (lpGefeuert) { lpGefeuert = false; e.preventDefault(); e.stopPropagation(); } }, true);
  document.addEventListener('contextmenu', (e) => { if (e.target.closest && e.target.closest('[data-lang]')) e.preventDefault(); });

  // Sichtbares Antippen: Element wird kurz dunkler
  document.addEventListener('pointerdown', (e) => {
    const el = e.target.closest && e.target.closest('button, a, .anw, label.chip, [data-act]');
    if (!el || el.disabled || el.classList.contains('ueberlagerung')) return;
    el.classList.add('gedrueckt');
    const weg = () => setTimeout(() => el.classList.remove('gedrueckt'), 140);
    el.addEventListener('pointerup', weg, { once: true });
    el.addEventListener('pointercancel', weg, { once: true });
    el.addEventListener('pointerleave', weg, { once: true });
    setTimeout(() => el.classList.remove('gedrueckt'), 700);
  }, { passive: true });
  const WAHL = {
    'akt-bereich': (v) => { const E = aktEinstellung(); E.bereich = v; speichere('volo.akt', E); S.aktAlle = false; },
    'akt-sort': (v) => { const E = aktEinstellung(); E.sort = v; speichere('volo.akt', E); },
    'pub-name': (v) => { S.pub.personId = v; S.pub.ziffern = ''; setTimeout(() => { const f = document.getElementById('pub-ziffern'); if (f) f.focus(); }, 0); },
    'v-sort': (v) => { S.vSort = v; speichere('volo.vsort', v); },
    'v-status': (v) => { S.filter.ausb = v === 'ausb'; S.filter.int = v === 'int'; },
    'v-offen': (v) => { S.filter.offen = v === 'offen'; },
    'hist-jahr': (v) => { S.histJahr = v; },
    'abend-jahr': (v) => { speichere('volo.abend.jahr', v); S.abendMehr = 0; },
    'hist-wh': (v) => { S.histWh = v === 'ja'; },
    'std-person': (v) => { S.stdPerson = v; },
    'vorlage-kat': (v) => {
      const ta = document.getElementById('vorlage-text'); const an = document.querySelector('form[data-form="vorlage-eigen"] input[name="Anlass"]');
      S.modal.kat = v; if (ta) S.modal.text = ta.value; if (an) S.modal.anlass = an.value;
    },
    'erinnern-vorlage': (v) => { S.modal.vorlageId = v; S.modal.text = undefined; },
    'einladung-vorlage': (v) => { S.modal.vorlageId = v; S.modal.text = undefined; },
    'stat-jahr': (v) => { S.statJahr = v; },
    'stat-person': (v) => { S.statPerson = v; },
    'stat-art': (v) => { S.statArt = v; },
    'bericht-jahr': (v) => { S.berichtJahr = v; },
  };
  $app.addEventListener('change', (e) => {
    const t = e.target;
    if (t.name === 'termin' && t.form && t.form.dataset.form === 'zuteilen') {
      const box = document.getElementById('zut-spaet');
      if (box) { box.hidden = !!t.dataset.vorbei || !t.dataset.spaet; const d = t.form.querySelector('input[name="angemeldet_am"]'); if (d && t.dataset.schluss) d.value = t.dataset.schluss < heute() ? t.dataset.schluss : heute(); }
      const nb = document.getElementById('zut-nachtrag'); // seit 0.24.0: vergangener Termin → Ergebnis wählen
      if (nb) nb.hidden = !t.dataset.vorbei;
      return;
    }
    if (t.name === 'spaet') { const d = document.getElementById('zut-datum'); if (d) d.hidden = t.value !== 'rechtzeitig'; return; }
    if (t.id === 'zut-ang-datum') {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(t.value) || t.value > heute()) { toast('Bitte ein Datum bis heute wählen.'); return; }
      aendern('Zuteilungen', { ID: t.dataset.zid, Angemeldet_am: t.value }); toast('Anmeldedatum geändert.', null, null, 'dezent'); render(); return;
    }
    if (t.id === 'zut-nachmeldung') { aendern('Zuteilungen', { ID: t.dataset.zid, Nachmeldung: t.checked ? 'ja' : 'nein' }); toast(t.checked ? 'Als Nachmeldung vermerkt.' : 'Keine Nachmeldung.', null, null, 'dezent'); render(); return; }
    if (t.id === 'pub-merken') { S.pub.merken = t.checked; return; }
    const k = e.target.dataset && e.target.dataset.wahl;
    if (k && WAHL[k]) { WAHL[k](e.target.value); render(); }
  });
  $app.addEventListener('toggle', (e) => { const d = e.target; if (d.dataset && d.dataset.merk) speichere(d.dataset.merk, d.open); }, true);
  $app.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const tip = e.target.closest && e.target.closest('[data-tip]'); if (tip) tipZeigen(tip, e.clientX, e.clientY); else tipWeg(); });
  window.addEventListener('scroll', tipWeg, { passive: true });
  window.addEventListener('hashchange', tipWeg);
  document.addEventListener('click', (e) => { const l = document.getElementById('tel-liste'); if (l && !l.hidden && !e.target.closest('.tel-zeile')) l.hidden = true; }, true);
  window.addEventListener('online', () => { S.online = true; abgleich(); });
  window.addEventListener('offline', () => { S.online = false; render(); });
  let versteckt = 0;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { versteckt = Date.now(); return; }
    if (S.auth && S.entsperrt && versteckt && Date.now() - versteckt > 10 * 60 * 1000) { S.entsperrt = false; S.pinAendern = null; S.pinEingabe = ''; sessionStorage.removeItem('volo.offen'); render(); return; }
    if (S.auth && S.entsperrt) abgleich();
  });

  function schriftSetzen(s) { document.documentElement.classList.remove('schrift-2', 'schrift-3'); if (s > 1) document.documentElement.classList.add('schrift-' + s); }

  // ── Start ───────────────────────────────────────────────────
  function start() {
    schriftSetzen(lade(LS.schrift, 1));
    const m = location.hash.match(/einladung=([a-z0-9]+)/i);
    S.auth = lade(LS.auth, null);
    if (m && !S.auth) S.einladung = m[1];
    else if (m && S.auth) { toast('Dieses Handy ist schon angemeldet.'); history.replaceState(null, '', location.pathname + '#/aktuell'); }
    S.server = normalisieren(lade(LS.server, null));
    S.stand = lade(LS.stand, '');
    S.vollAm = lade(LS.voll, 0);
    S.queue = lade(LS.queue, []);
    S.fehlerOps = lade(LS.fehler, []);
    S.fotos = lade('volo.fotos', {}) || {}; S.gross = {};
    S.letzterSync = lade(LS.sync, null);
    S.entsperrt = sessionStorage.getItem('volo.offen') === '1';
    if (S.auth) aufbauen();
    S.pub = pubAus(location.hash);
    if (S.pub) { pubLaden(); }
    else render();
    if (S.auth && S.entsperrt && !S.pub) { S.startPruefung = true; abgleich(); neuInVersion(); }
    setInterval(() => { if (S.auth && S.entsperrt && !document.hidden && !S.pub) abgleich(); }, 30000); // seit 0.18.0 alle 30 s (kurze Antwort, wenn nichts neu ist)
    // Während eines Übungs öfter abgleichen, damit QR-Check-ins rasch auftauchen
    setInterval(() => {
      if (!S.auth || !S.entsperrt || document.hidden || S.pub || S.modal) return;
      const r = route();
      const a = r[0] === 'abend' && S.idx && S.idx.abend[r[1]];
      if (a && a.Datum === heute() && !a.Abgeschlossen_am) abgleich();
    }, 15000);
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
      // Tipp auf eine Benachrichtigung: zur passenden Seite springen
      navigator.serviceWorker.addEventListener('message', (e) => { if (e.data && e.data.ziel) location.hash = e.data.ziel; });
    }
    if (S.auth) metaSpeichern();
  }
  window.VOLO_DEBUG = { S: S, punkte: (id) => punkte(person(id)) };
  start();
})();
