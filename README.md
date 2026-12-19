# Blockshot AR

AR-Laser-Tag und Drohnen-Shooter fürs Handy, komplett im Browser.

- **Duell (2 Handys):** Die KI erkennt den Gegner im Kamerabild, man trifft ihn mit dem Fadenkreuz.
- **Team gegen Drohnen (2 Handys):** Gemeinsame Wellen, Boss-Drohnen mit geteiltem Leben, gegenseitiges Retten.
- **Drohnen-Jagd (1 Handy):** 3D-Drohnen fliegen durch den echten Raum, Zielen per Bewegungssensor.

Realistische, runde 3D-Waffen (Pistole, MP, Schrotflinte, Scharfschützengewehr) mit Händen, Rückstoß, Hülsenauswurf und Nachladeanimation (three.js).

**Steuerung ohne Knöpfe:** Handy bewegen = zielen · Fadenkreuz auf dem Ziel = automatisch Feuer · Handy kurz nach unten kippen = nachladen · Scharfschütze ruhig halten = Zoom · im Team schütteln = Hilfe rufen. Die Kamera läuft dauerhaft im Hintergrund, auch im Menü.

## Spielen

`index.html` über **HTTPS** öffnen (z. B. GitHub Pages), Kamera erlauben, Handy quer halten.
Für Duell und Team: ein Handy erstellt einen Raum, das andere scannt den QR-Code. Am besten beide im selben WLAN.

Genutzte Bibliotheken (per CDN): three.js 0.187, TensorFlow.js 4.22 + COCO-SSD 2.2.3, PeerJS 1.5.5, qrcodejs 1.0.0.
