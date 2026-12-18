export const thesis = 'https://github.com/Cedric-CJ/Bachelorarbeit/blob/main/Bachelorthesis_Cedric_Jon_Arnhold_2026-Wirtschaftsinformatik.pdf'

export const updates = {
  de: [
    {
      id: 'bachelorarbeit', topic: 'Bachelorarbeit',
      title: 'Sechs Rohre bestellt, sieben bestätigt',
      summary: 'Bei einer Bestellung fällt ein Zahlendreher im besten Fall gleich auf. Im schlechtesten Fall steht der Lkw schon auf dem Hof. Für meine Bachelorarbeit habe ich untersucht, an welchen Stellen sich solche Fehler im Einkauf eines kleinen Metallbaubetriebs früher erkennen lassen.',
      sections: [
        { content: 'Mich hat interessiert, wie aus einer Stückliste eine Bestellung wird. Dafür bin ich mit dem Inhaber die einzelnen Arbeitsschritte durchgegangen. Woher weiß er, bei wem er welches Material anfragen kann? Was passiert, wenn in einer Zeile die Norm fehlt? Und wer vergleicht die Auftragsbestätigung noch einmal mit der Bestellung?' },
        { content: 'Den bisherigen Ablauf habe ich in BPMN modelliert. Für jede Schwachstelle habe ich eingeschätzt, wie häufig sie auftritt, welche Folgen sie hat und wie leicht sie zu entdecken ist. Eine fehlende Norm kann sich durch die gesamte Beschaffung ziehen. Deshalb prüft mein neuer Ablauf diese Angabe direkt beim Einlesen der Stückliste.' },
        { content: 'Aus der Fallanalyse ist ein ausführbarer Prototyp in n8n entstanden. Der fertige Workflow umfasst 136 Bausteine. In 57 davon steckt eigener JavaScript Code. Sie prüfen Angaben, berechnen Kosten und halten fest, an welcher Stelle es weitergeht. Hinzu kommen Formulare, E-Mails, ein lokal betriebenes Sprachmodell und die Freigaben durch den Betrieb.' },
        { content: 'In fünf Testläufen habe ich den Ablauf geprüft. Im ersten kam die Bestellung bis zur Übergabe an den Wareneingang. Danach ließ ich einmal die Norm und einmal die Zuordnung zum Lieferanten fehlen. Beides blieb zur Klärung offen. Im vierten Fall kostete dasselbe Teil bei zwei Anbietern zehn Euro. Erst mit Lieferung und Entladung stand fest, welches Angebot günstiger war. Für 20 Stück waren es insgesamt 230 Euro.' },
        { content: 'Für den letzten Test habe ich bewusst eine falsche Auftragsbestätigung geschrieben. Bestellt waren sechs Edelstahlrohre. In der Bestätigung standen sieben und ein Positionspreis von 420 Euro. Der Lieferant hatte also bereits auf die Bestellung reagiert. Würde der Ablauf jetzt einfach weiterlaufen, könnte die Abweichung bis zur Lieferung unbemerkt bleiben.' },
        { content: 'Das Modell gab für Menge und Preis jeweils null aus, obwohl beide Werte im Text standen. Damit hatte es den Unterschied zwischen sechs und sieben gar nicht erkannt. Genau deshalb hatte ich die Prüfung eingebaut. Eine unklare Antwort durfte den Vorgang nicht abschließen. Die Bestätigung ging zur Prüfung zurück und die Ablehnung wurde protokolliert.' },
        { content: 'Mein Fazit für kleine Betriebe ist, zuerst die Angaben zu klären, mit denen alle weiterarbeiten. Eine gepflegte Lieferantenliste macht das Wissen des Inhabers auch für die Vertretung zugänglich. Ein einheitlicher Vergleich zeigt, was die Bestellung tatsächlich kostet. Wer sie freigibt, muss die Originalangaben daneben sehen können. Der Prototyp hat diese Schritte im Test verbunden. Für den laufenden Betrieb bleiben Aufwand, Wartung, Zugriffsrechte und Zuständigkeiten zu klären.' },
        { content: 'Meine Bachelorarbeit wurde mit „sehr gut“ bewertet. Im Anhang findest du die Prozessmodelle und die Protokolle aller fünf Tests. Wenn du in einem Kleinstunternehmen oder kleinen Betrieb arbeitest und einen eigenen Ablauf analysieren möchtest, schreib mir gern, wo ihr heute noch von Hand nachprüfen müsst.' }
      ],
      contact: 'Über eine Prozessanalyse sprechen',
      linkText: 'Bachelorarbeit auf GitHub lesen (PDF)', linkUrl: thesis
    },
    {
      id: 'heimserver', topic: 'Selfhosting',
      title: 'Meine eigene Cloud auf dem Raspberry Pi',
      summary: 'Wenn ich die Fotos einer Reise in voller Auflösung teilen möchte, liegen die Bilder schon auf meiner Festplatte. Warum sollte ich dafür jeden Monat zusätzlichen Speicher mieten?',
      sections: [
        { content: 'Was mich am Selfhosting interessiert, ist die Entscheidung, welche Daten ich überhaupt aus der Hand gebe. Für meine Fotos nutze ich Immich. Android und iPhone laden neue Aufnahmen auf meinen Raspberry Pi. Meine beiden vorhandenen Fotoordner konnte ich direkt einbinden. So finde ich die alten und die neuen Bilder in derselben Ansicht.' },
        { content: 'Die Toshiba mit 4 TB ist für mich das, was OneDrive sonst unterwegs wäre. Über FileBrowser Quantum öffne ich meine Dateien auch ohne VPN. Für ein Fotoalbum erstelle ich einen eigenen Link. Möchte ich Bilder von anderen einsammeln, gebe ich ihnen einen Ordner nur zum Hochladen frei. Dafür braucht niemand Zugriff auf mein übriges Heimnetz.' },
        { content: 'Zu Hause öffne ich die Ordner am PC über SMB. AdGuard Home blockiert viele Werbeanfragen und sorgt dafür, dass der Name von Quantum im Heimnetz auf die feste interne Adresse zeigt. Wenn ich unterwegs auf andere interne Dienste zugreifen möchte, verbinde ich mich über WireGuard mit meiner FRITZ!Box.' },
        { content: 'Eine versehentlich gelöschte Datei hole ich zuerst aus dem Papierkorb der Freigabe zurück. Die Spiegelung im RAID 10 übernimmt auch Löschungen. Für ältere Stände legt Kopia jeden Sonntag um 3 Uhr eine verschlüsselte Sicherung auf dem ORICO an. Die Wiederherstellung habe ich ausprobiert und ein Prozent der gesicherten Daten auf Integrität geprüft. Bei Problemen meldet sich ntfy.' },
        { content: 'Die Software ist Open Source und ich brauche dafür kein Speicherabo. Dafür kümmere ich mich selbst um die Festplatten, die Updates und die Frage, ob sich eine Sicherung wirklich zurückspielen lässt. Wenn du zu Hause oder in deiner Firma die Dateiablage neu ordnen möchtest, erzähl mir gern, wer von wo auf welche Dateien zugreifen soll.' }
      ],
      contact: 'Über dein Heimnetz oder Firmennetz sprechen'
    }
  ],
  en: [
    {
      id: 'bachelorarbeit', topic: 'Bachelor’s thesis',
      title: 'Six pipes ordered, seven confirmed',
      summary: 'When an order goes wrong, you might spot it straight away. Or the truck might already be outside. For my thesis I looked at how a small metalworking business could catch mistakes earlier.',
      sections: [
        { content: 'I asked the owner to walk me through an order. How does he know which suppliers to ask? What happens if a standard is missing from the parts list? Who checks the confirmation against the original order?' },
        { content: 'I mapped the existing process in BPMN and assessed how often each problem might occur, its consequences and how easily it could be spotted. A missing standard could affect every subsequent step, so my workflow checks that field as soon as it reads the parts list.' },
        { content: 'I built a working prototype in n8n. The final workflow has 136 nodes, including 57 with custom JavaScript for checks, calculations and status updates. It connects forms, email, a local language model and human approvals.' },
        { content: 'I ran five tests. The first reached the handover to goods receiving. In the next two, a missing standard and a missing supplier match each triggered a review. In the fourth, two suppliers quoted €10 per item. Delivery and unloading costs broke the tie. The cheaper offer came to €230 for 20 items.' },
        { content: 'For the last test I deliberately changed the confirmation. The order was for six stainless steel pipes. The confirmation listed seven and a line price of €420. I wanted to know whether a mismatch could slip through at the last opportunity to correct it before delivery.' },
        { content: 'The model returned zero for both quantity and price. It had missed the difference between six and seven. The workflow treated the response as uncertain, asked a person to check it and recorded the rejection.' },
        { content: 'My conclusion is to start with the information everyone needs. A supplier list makes the owner’s knowledge accessible to a colleague. A consistent comparison shows what an order will cost. The person approving it needs the original figures alongside the extracted values. The prototype connected these steps in a test environment. Running costs, access rights, maintenance and responsibilities still need to be settled before production use.' },
        { content: 'My thesis received a grade of “very good”. The appendix contains the process models and all five test records. If you run a micro or small business and would like to analyse a process, tell me where your team still has to check things by hand.' }
      ],
      contact: 'Discuss a process analysis', linkText: 'Read my thesis on GitHub (PDF, German)', linkUrl: thesis
    },
    {
      id: 'heimserver', topic: 'Self-hosting',
      title: 'My own cloud on a Raspberry Pi',
      summary: 'If my photos are already on a drive at home, why rent more storage every month just to share them in full resolution?',
      sections: [
        { content: 'What I like about self-hosting is deciding which data leaves my home. Immich collects photos from Android and iPhone and shows them alongside two existing photo libraries on my Raspberry Pi.' },
        { content: 'My 4 TB Toshiba drive is my own version of OneDrive. FileBrowser Quantum lets me open files away from home without a VPN, send a custom album link or offer an upload folder. Nobody needs access to the rest of my network to share pictures with me.' },
        { content: 'At home I open folders over SMB. AdGuard Home blocks many ad requests and points the local name for Quantum to its fixed internal address. For other private services I use WireGuard on my FRITZ!Box.' },
        { content: 'I check the shared folder’s recycle bin first if I delete something by mistake. RAID 10 mirrors deletions too. For older versions, Kopia makes an encrypted backup on the ORICO every Sunday at 3 am. I have tested a restore and verified one percent of the backup data. ntfy alerts me to problems.' },
        { content: 'Using open source software saves me a storage subscription. I take care of drives, updates and restore tests myself. If you want to rethink storage at home or at work, tell me who needs which files and where they work.' }
      ],
      contact: 'Discuss your home or business network'
    }
  ]
}
