# SeniorenBuddy – pausiert seit 13. Dezember 2026

Die App wurde auf Wunsch aus der sichtbaren Website genommen. Alle sechs HTML-Seiten wurden unverändert hierher verschoben. Der Ordner `_disabled` wird durch GitHub Pages/Jekyll nicht veröffentlicht und ist zusätzlich in `_config.yml` ausgeschlossen. Produktbilder bleiben an ihrem bisherigen Ort.

## Wieder aktivieren

1. Die drei Originaldateien aus `pages` zurück nach `/seniorenbuddy/` kopieren und die dortigen Weiterleitungsdateien ersetzen.
2. Die drei Dateien aus `legacy-urls` ins Repository-Hauptverzeichnis zurückkopieren und die dortigen Weiterleitungen ersetzen.
3. Die Karte aus `homepage-card.html` wieder im App-Raster der Hauptseite einfügen.
4. Den Eintrag aus `structured-data.json` wieder in die App-Liste der strukturierten Daten einfügen und deren Positionen fortlaufend nummerieren.
5. Die Zeilen aus `sitemap-entries.xml` wieder in `sitemap.xml` aufnehmen.
6. Vor einer erneuten Veröffentlichung Store-Link, Inhalte und Datenschutz prüfen.

Die Archivdateien sind Quellkopien für eine Wiederaufnahme, keine öffentlich verfügbaren Seiten. An den sechs früheren öffentlichen Adressen liegen ausschließlich Weiterleitungsdateien zur Hauptseite, mit `noindex` und ohne SeniorenBuddy-Inhalte. Die Weiterleitung funktioniert auch ohne JavaScript über einen Meta-Refresh; ein sichtbarer Link dient als Rückfall. Ein einfacher lokaler Dateiserver berücksichtigt den Jekyll-Ausschluss des Archivs nicht.
