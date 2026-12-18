// Public overview only. Keep hostnames, volume paths and credentials out of the blog.
export function networkGroups(english) {
  const t = (de, en) => english ? en : de
  const piOS = ['Raspberry Pi OS', 'https://www.raspberrypi.com/documentation/computers/os.html']
  const files = [t('Dateisysteme in OpenMediaVault', 'OpenMediaVault file systems'), 'https://docs.openmediavault.org/en/stable/administration/storage/filesystems.html']
  const mobile = [t('Handyfotos mit Immich sichern', 'Immich mobile backup'), 'https://docs.immich.app/features/mobile-backup/']
  const kopia = [t('Erste Sicherung mit Kopia', 'Getting started with Kopia'), 'https://kopia.io/docs/getting-started/']
  const alerts = [t('Nachrichten mit ntfy senden', 'Sending messages with ntfy'), 'https://docs.ntfy.sh/publish/']
  return [
    {
      id: 'access', heading: t('Zugriff', 'Access'), items: [
        {
          icon: 'phone', title: t('Handys', 'Phones'), note: 'Immich',
          detail: t('Android und iPhone laden neue Bilder über die Immich App auf den Raspberry Pi. Dort verwaltet Immich die Aufnahmen zusammen mit meinem bisherigen Fotoarchiv.',
            'Android and iPhone upload new photos to the Raspberry Pi through the Immich app. Immich shows them alongside my existing photo archive.'),
          links: [mobile]
        },
        {
          icon: 'pc', title: 'PC', note: 'SMB',
          detail: t('Am PC und am Laptop öffne ich die freigegebenen Ordner wie ein Netzlaufwerk. OpenMediaVault stellt sie über SMB bereit. Die Dateien liegen auf den vier Festplatten im RAID 10.',
            'On my PC and laptop I open shared folders as network drives. OpenMediaVault shares them over SMB. The files live on the four drives in the RAID 10 array.'),
          links: [['OpenMediaVault · SMB', 'https://docs.openmediavault.org/en/stable/administration/services/samba.html']]
        },
        {
          icon: 'box', title: 'Quantum', note: t('Dateien teilen', 'File sharing'),
          detail: t('Über FileBrowser Quantum greife ich unterwegs ohne VPN auf meine Toshiba zu. Ich teile Dateien per eigenem Link oder richte einen Ordner nur für Uploads ein. Wer dort etwas ablegt, sieht die anderen Dateien nicht.',
            'FileBrowser Quantum gives me access to my Toshiba drive without a VPN. I can share a custom link or create an upload folder where visitors cannot see other files.'),
          links: [[t('Ordner für Uploads', 'Upload folders'), 'https://filebrowserquantum.com/en/docs/shares/upload-shares/'],
            [t('Optionen für Freigaben', 'Sharing options'), 'https://filebrowserquantum.com/en/docs/shares/options/']]
        },
        {
          icon: 'globe', title: 'VPN', note: 'WireGuard',
          detail: t('Unterwegs verbinde ich mein Handy über WireGuard mit der FRITZ!Box. Über diesen Zugang erreiche ich die Dienste im Heimnetz auch aus dem Mobilfunknetz.',
            'When I’m away I connect my phone to the FRITZ!Box using WireGuard. I can reach services on my home network over a mobile connection.'),
          links: [[t('WireGuard einrichten am Beispiel der FRITZ!Box 7590', 'WireGuard example for the FRITZ!Box 7590'), t(
            'https://fritz.com/apps/knowledge-base/fritz-box-7590/3684_wireguard-vpn-zur-fritz-box-am-smartphone-oder-tablet-einrichten',
            'https://fritz.com/en/apps/knowledge-base/fritz-box-7590/3684_setting-up-a-wireguard-vpn-to-the-fritz-box-on-a-smartphone-or-tablet')]]
        }
      ]
    },
    {
      id: 'services', heading: t('Server und Dienste', 'Server and services'), items: [
        {
          icon: 'chip', title: 'Raspberry Pi 4', note: '8 GB RAM · LAN · OpenMediaVault · Docker',
          detail: t('Der Raspberry Pi hängt per Netzwerkkabel an der FRITZ!Box. OpenMediaVault verwaltet die Datenträger und Freigaben. Docker führt die Anwendungen in Containern aus. Das Betriebssystem liegt auf einer eigenen Speicherkarte.',
            'My Raspberry Pi connects to the FRITZ!Box by Ethernet. OpenMediaVault manages disks and shared folders. Docker runs applications in containers. The operating system lives on its own memory card.'),
          links: [piOS, files, ['Docker Engine · Debian', 'https://docs.docker.com/engine/install/debian/']]
        },
        {
          icon: 'photo', title: 'Immich', note: t('Fotoarchiv', 'Photo archive'),
          detail: t('Neben den neuen Aufnahmen vom Handy bindet Immich zwei bestehende Ordner als externe Bibliotheken ein. Die Originale bleiben dort, wo sie liegen. Für eine Wiederherstellung sind auch die Datenbank und die zugehörigen Bilddateien wichtig.',
            'Immich indexes two existing folders as external libraries alongside my phone uploads. The originals stay in their folders. Restoring Immich also requires its database and the corresponding image files.'),
          links: [['Immich · Docker Compose', 'https://docs.immich.app/install/docker-compose/'],
            [t('Externe Bibliotheken', 'External libraries'), 'https://docs.immich.app/features/libraries/'],
            [t('Sicherung und Wiederherstellung', 'Backup and restore'), 'https://docs.immich.app/administration/backup-and-restore/']]
        },
        {
          icon: 'box', title: 'Portainer', note: t('Container', 'Containers'),
          detail: t('In Portainer sehe ich, welche Container Docker auf dem Pi ausführt. Wenn eine Anwendung nach einem Update nicht startet, kann ich dort ihren Zustand und die Protokolle prüfen.',
            'Portainer shows me which containers Docker is running on the Pi. If an application fails to start after an update, I can inspect its status and logs there.'),
          links: [['Portainer CE · Docker', 'https://docs.portainer.io/start/install-ce/server/docker/linux'], ['Docker Compose', 'https://docs.docker.com/compose/']]
        },
        {
          icon: 'shield', title: 'AdGuard Home', note: 'DNS',
          detail: t('AdGuard Home blockiert viele Werbeanfragen, bevor die Werbung lädt. Im Heimnetz ordne ich dem Namen von Quantum eine feste interne Adresse zu. Der Zugang von unterwegs läuft separat über Quantum.',
            'AdGuard Home blocks many ads before they load. At home it maps the name of Quantum to a fixed local address. Remote access to Quantum works separately.'),
          links: [['AdGuard Home · Docker', 'https://github.com/AdguardTeam/AdGuardHome/wiki/Docker']]
        },
        {
          icon: 'bell', title: 'ntfy', note: t('Warnungen', 'Alerts'),
          detail: t('Über ntfy bekomme ich Meldungen zum System, zum Speicherplatz und zu den Sicherungen. Wenn bei einem Sicherungslauf etwas schiefgeht, kann ich den betreffenden Lauf in Kopia prüfen.',
            'I use ntfy for system, storage and backup alerts. If a backup fails I can check the corresponding run in Kopia.'),
          links: [alerts]
        }
      ]
    },
    {
      id: 'storage', heading: t('Speicher und Sicherungen', 'Storage and backups'), items: [
        {
          icon: 'sd', title: t('Systemkarte', 'System card'), note: 'SD · 59 GB',
          detail: t('Auf der Speicherkarte läuft Raspberry Pi OS auf Basis von Debian. So kann ich das System aktualisieren und aufräumen, während meine Fotos und Dokumente auf dem Festplattenverbund liegen.',
            'The memory card runs Raspberry Pi OS, based on Debian. I maintain the operating system separately from the photos and documents on the disk array.'),
          links: [piOS]
        },
        {
          icon: 'disk', title: 'RAID 10', note: '4 × 6 TB · ext4',
          detail: t('Meine Fotos und Dateien liegen auf vier Festplatten. Wenn ich über SMB etwas lösche, schaue ich zuerst im Papierkorb der Freigabe nach. RAID 10 spiegelt die Löschung. Eine ältere Version finde ich in der Sicherung von Kopia.',
            'My photos and files live on four drives. When I delete a file over SMB, I first look in the shared folder’s recycle bin. RAID 10 mirrors deletions. Kopia keeps older versions.'),
          links: [['OpenMediaVault · RAID', 'https://docs.openmediavault.org/en/stable/administration/storage/raid.html'], files]
        },
        {
          icon: 'history', title: 'Kopia', note: 'ORICO · 2 × 6 TB',
          detail: t('Jeden Sonntag um 3 Uhr legt Kopia eine verschlüsselte Sicherung auf dem ORICO ab. Die beiden Platten bilden ein RAID 0 mit ext4. Durch die Versionierung kann ich einen früheren Stand auswählen und Dateien daraus zurückholen. ntfy informiert mich über Probleme beim Sichern.',
            'Every Sunday at 3 am, Kopia writes an encrypted snapshot to the ORICO enclosure. Its two disks form a RAID 0 array formatted with ext4. I can select an older snapshot to restore a file. I get backup alerts through ntfy.'),
          links: [kopia, [t('Sicherungen überprüfen', 'Verify snapshots'), 'https://kopia.io/docs/advanced/consistency/'], alerts]
        },
        {
          icon: 'disk', title: 'Toshiba', note: t('Extern · 4 TB', 'External · 4 TB'),
          detail: t('Die 4 TB nutze ich als meine eigene Cloud für unterwegs. Mit Quantum teile ich einzelne Dateien und nehme Uploads entgegen. Die wöchentliche Sicherung liegt auf dem ORICO.',
            'I use this 4 TB drive as my personal cloud. Quantum lets me share selected files and receive uploads. My weekly backup goes to the ORICO.'),
          links: [files]
        }
      ]
    }
  ]
}
