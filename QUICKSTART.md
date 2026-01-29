# Quick Start Guide

## Installation & Entwicklung

```bash
# 1. Dependencies installieren
npm install

# 2. Development Server starten
npm run dev

# 3. Website öffnen
# Öffnen Sie http://localhost:5173 im Browser
```

## Wichtige Konfigurationen vor dem Deployment

### 1. Kontaktdaten aktualisieren

Suchen und ersetzen Sie in folgenden Dateien:
- `src/components/Footer.jsx`
- `src/pages/Contact.jsx`
- `src/pages/PrivacyPolicy.jsx`
- `src/pages/Impressum.jsx`
- `index.html` (Meta-Tags)

**Zu aktualisieren:**
- E-Mail-Adresse
- Telefonnummer
- Adresse
- Firmenname

### 2. Calendly URL

In `src/pages/Contact.jsx`:
```javascript
const calendlyUrl = 'https://calendly.com/IHR-USERNAME/IHR-EVENT-TYP'
```

### 3. Power BI Dashboard URL

In `src/pages/Portfolio.jsx`:
```javascript
const powerBIDashboardUrl = 'https://app.powerbi.com/view?r=IHRE_EMBED_URL'
```

### 4. Domain-URLs

In folgenden Dateien:
- `public/sitemap.xml` - Alle URLs aktualisieren
- `public/robots.txt` - Sitemap-URL aktualisieren

### 5. Impressum vervollständigen

In `src/pages/Impressum.jsx`:
- Vollständige Firmenadresse
- Geschäftsführer/Inhaber
- Handelsregister-Nummer (falls vorhanden)
- USt-IdNr. (falls vorhanden)

## Build & Deployment

```bash
# Production Build erstellen
npm run build

# Build lokal testen
npm run preview
```

## Nächste Schritte

1. Lesen Sie `DEPLOYMENT.md` für detaillierte Deployment-Anleitung
2. Lesen Sie `README.md` für allgemeine Informationen
3. Testen Sie alle Seiten lokal
4. Führen Sie einen Production Build durch
5. Deployen Sie auf Vercel
6. Verbinden Sie Ihre Domain

## Häufige Probleme

### Icons werden nicht angezeigt
```bash
npm install lucide-react
```

### Build schlägt fehl
```bash
# Dependencies neu installieren
rm -rf node_modules package-lock.json
npm install
```

### Tailwind Styles werden nicht angewendet
- Überprüfen Sie `tailwind.config.js`
- Stellen Sie sicher, dass `src/index.css` die Tailwind-Direktiven enthält

## Support

Bei Fragen konsultieren Sie:
- `README.md` - Allgemeine Dokumentation
- `DEPLOYMENT.md` - Deployment-Anleitung
- Vercel Docs: https://vercel.com/docs
