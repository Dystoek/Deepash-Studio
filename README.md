# Data & AI Consulting Website

Eine professionelle, responsive Website für ein Berlin-basiertes Daten- und KI-Beratungsunternehmen, erstellt mit React und Tailwind CSS.

## Features

- ✅ Responsive Design für alle Geräte
- ✅ SEO-optimiert mit Meta-Tags und strukturierten Daten
- ✅ DSGVO-konform mit Cookie-Consent und Datenschutzerklärung
- ✅ Moderne Animationen mit Framer Motion
- ✅ Calendly-Integration für Terminbuchungen
- ✅ Power BI Dashboard-Einbettung
- ✅ Ultra-professionelles Design

## Seiten

- **Homepage**: Positionierungsstatement und Call-to-Action
- **Leistungen**: Drei feste Angebote (Power BI Dashboards, AI Analytics Tools, Monatlicher Retainer)
- **Portfolio**: Zwei Demo-Projekte mit interaktivem Power BI Dashboard
- **Über uns**: Unternehmensinformationen und Team
- **Kontakt**: Kontaktformular und Calendly-Integration
- **Datenschutz**: DSGVO-konforme Datenschutzerklärung

## Installation

```bash
# Dependencies installieren
npm install

# Development Server starten
npm run dev

# Production Build erstellen
npm run build

# Production Build lokal testen
npm run preview
```

## Konfiguration

### Calendly Integration

Ersetzen Sie in `src/pages/Contact.jsx` die `calendlyUrl` Variable mit Ihrer eigenen Calendly-URL:

```javascript
const calendlyUrl = 'https://calendly.com/ihr-username/beratung'
```

### Power BI Dashboard

Ersetzen Sie in `src/pages/Portfolio.jsx` die `powerBIDashboardUrl` Variable mit Ihrer Power BI Embed-URL:

```javascript
const powerBIDashboardUrl = 'https://app.powerbi.com/view?r=IHRE_EMBED_URL'
```

Die Embed-URL finden Sie in Power BI Service unter:
1. Dashboard öffnen
2. "Einbetten" → "Website oder Portal"
3. Embed-URL kopieren

### Kontaktdaten

Aktualisieren Sie die Kontaktdaten in folgenden Dateien:
- `src/components/Footer.jsx`
- `src/pages/Contact.jsx`
- `src/pages/PrivacyPolicy.jsx`
- `index.html` (Meta-Tags)

## Deployment auf Vercel

### Option 1: Via Vercel CLI

```bash
# Vercel CLI installieren (falls nicht vorhanden)
npm i -g vercel

# Deployment
vercel

# Production Deployment
vercel --prod
```

### Option 2: Via GitHub Integration

1. Erstellen Sie ein GitHub Repository
2. Pushen Sie den Code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/ihr-username/ihr-repo.git
   git push -u origin main
   ```
3. Gehen Sie zu [vercel.com](https://vercel.com)
4. Importieren Sie Ihr GitHub Repository
5. Vercel erkennt automatisch die Vite-Konfiguration
6. Klicken Sie auf "Deploy"

Die `vercel.json` Datei ist bereits konfiguriert für optimale Performance.

## Domain-Registrierung (.de Domain)

### Via IONOS

1. Gehen Sie zu [ionos.de](https://www.ionos.de)
2. Suchen Sie nach Ihrer gewünschten .de Domain
3. Registrieren Sie die Domain
4. In Vercel:
   - Gehen Sie zu Project Settings → Domains
   - Fügen Sie Ihre Domain hinzu
   - Folgen Sie den DNS-Anweisungen von Vercel
   - Aktualisieren Sie Ihre DNS-Einstellungen bei IONOS

### Alternative Domain-Anbieter

- **Hetzner**: [hetzner.de](https://www.hetzner.de)
- **Strato**: [strato.de](https://www.strato.de)
- **Namecheap**: [namecheap.com](https://www.namecheap.com)

## DSGVO-Compliance

Die Website ist DSGVO-konform ausgestattet mit:

- ✅ Cookie-Consent-Banner
- ✅ Datenschutzerklärung
- ✅ Kontaktformular mit Datenschutz-Hinweis
- ✅ Keine Tracking-Cookies ohne Einwilligung

**Wichtig**: Vor dem Go-Live sollten Sie:

1. Die Datenschutzerklärung von einem Anwalt prüfen lassen
2. Ein Impressum hinzufügen (gesetzlich erforderlich in Deutschland)
3. Die Kontaktdaten in allen Dateien aktualisieren
4. Die Cookie-Einstellungen entsprechend Ihrer verwendeten Services anpassen

## SEO-Optimierung

Die Website enthält:

- Meta-Tags für Titel, Beschreibung und Open Graph
- Semantisches HTML
- Strukturierte Daten (können erweitert werden)
- Sitemap (kann mit einem Plugin generiert werden)
- Robots.txt (kann hinzugefügt werden)

### Weitere SEO-Maßnahmen

1. **Google Search Console**: Registrieren Sie Ihre Website
2. **Google Analytics**: Optional hinzufügen (mit Cookie-Consent)
3. **Sitemap**: Generieren Sie eine sitemap.xml
4. **Robots.txt**: Erstellen Sie eine robots.txt Datei

## Browser-Unterstützung

- Chrome (neueste Version)
- Firefox (neueste Version)
- Safari (neueste Version)
- Edge (neueste Version)

## Technologie-Stack

- **React 18**: UI-Framework
- **Vite**: Build-Tool
- **Tailwind CSS**: Styling
- **Framer Motion**: Animationen
- **React Router**: Navigation
- **Lucide React**: Icons

## Lizenz

Alle Rechte vorbehalten. © 2024 Data & AI Consulting

## Support

Bei Fragen oder Problemen kontaktieren Sie bitte: info@data-ai-consulting.de
