# Deployment Guide - Data & AI Consulting Website

Diese Anleitung führt Sie Schritt für Schritt durch das Deployment der Website auf Vercel und die Einrichtung einer .de Domain.

## Voraussetzungen

- Node.js 18+ installiert
- Git installiert
- Vercel Account (kostenlos erstellbar)
- Domain-Anbieter Account (IONOS, Hetzner, etc.)

## Schritt 1: Lokale Installation

```bash
# Dependencies installieren
npm install

# Development Server starten (optional, zum Testen)
npm run dev
```

Die Website sollte jetzt unter `http://localhost:5173` erreichbar sein.

## Schritt 2: GitHub Repository erstellen

1. Erstellen Sie ein neues Repository auf GitHub
2. Initialisieren Sie Git im Projektordner:

```bash
git init
git add .
git commit -m "Initial commit: Data & AI Consulting Website"
git branch -M main
git remote add origin https://github.com/IHR-USERNAME/IHR-REPO.git
git push -u origin main
```

## Schritt 3: Vercel Deployment

### Option A: Via Vercel Dashboard (Empfohlen)

1. Gehen Sie zu [vercel.com](https://vercel.com) und melden Sie sich an
2. Klicken Sie auf "Add New Project"
3. Importieren Sie Ihr GitHub Repository
4. Vercel erkennt automatisch:
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Klicken Sie auf "Deploy"
6. Nach erfolgreichem Deployment erhalten Sie eine URL (z.B. `ihr-projekt.vercel.app`)

### Option B: Via Vercel CLI

```bash
# Vercel CLI installieren
npm i -g vercel

# Login
vercel login

# Deployment
vercel

# Production Deployment
vercel --prod
```

## Schritt 4: Domain-Registrierung (.de Domain)

### Via IONOS (Empfohlen)

1. Gehen Sie zu [ionos.de](https://www.ionos.de)
2. Suchen Sie nach Ihrer gewünschten Domain (z.B. `data-ai-consulting.de`)
3. Wählen Sie die Domain aus und registrieren Sie sie
4. Wählen Sie eine Laufzeit (mindestens 1 Jahr)
5. Abschließen Sie den Bestellvorgang

**Kosten**: Ca. 1-5€/Jahr für eine .de Domain

### Alternative Anbieter

- **Hetzner**: [hetzner.de](https://www.hetzner.de) - Ab 0,99€/Jahr
- **Strato**: [strato.de](https://www.strato.de) - Ab 0,99€/Jahr
- **Namecheap**: [namecheap.com](https://www.namecheap.com) - International

## Schritt 5: Domain mit Vercel verbinden

1. Gehen Sie zu Ihrem Vercel Dashboard
2. Wählen Sie Ihr Projekt aus
3. Gehen Sie zu **Settings** → **Domains**
4. Klicken Sie auf **Add Domain**
5. Geben Sie Ihre Domain ein (z.B. `data-ai-consulting.de`)
6. Vercel zeigt Ihnen die benötigten DNS-Einstellungen:
   - **A Record**: `76.76.21.21` (oder ähnlich)
   - **CNAME Record**: `cname.vercel-dns.com` (für www-Subdomain)

## Schritt 6: DNS-Einstellungen bei IONOS konfigurieren

1. Loggen Sie sich in Ihr IONOS Kundencenter ein
2. Gehen Sie zu **Domains & SSL** → Ihre Domain
3. Klicken Sie auf **DNS-Verwaltung**
4. Fügen Sie die folgenden Einträge hinzu:

### Für Root-Domain (data-ai-consulting.de):
- **Typ**: A
- **Name**: @ (oder leer lassen)
- **Wert**: `76.76.21.21` (von Vercel bereitgestellt)
- **TTL**: 3600

### Für www-Subdomain (www.data-ai-consulting.de):
- **Typ**: CNAME
- **Name**: www
- **Wert**: `cname.vercel-dns.com` (von Vercel bereitgestellt)
- **TTL**: 3600

5. Speichern Sie die Änderungen

**Hinweis**: DNS-Änderungen können 24-48 Stunden dauern, sind aber meist innerhalb weniger Stunden aktiv.

## Schritt 7: Website-Konfiguration aktualisieren

Nach dem Domain-Setup müssen Sie folgende Dateien aktualisieren:

### 1. Sitemap aktualisieren

Bearbeiten Sie `public/sitemap.xml` und ersetzen Sie alle URLs:

```xml
<!-- Vorher -->
<loc>https://www.data-ai-consulting.de/</loc>

<!-- Nachher -->
<loc>https://www.IHRE-DOMAIN.de/</loc>
```

### 2. Robots.txt aktualisieren

Bearbeiten Sie `public/robots.txt`:

```
Sitemap: https://www.IHRE-DOMAIN.de/sitemap.xml
```

### 3. Meta-Tags aktualisieren

Bearbeiten Sie `index.html` und aktualisieren Sie:
- `og:url` Meta-Tags
- Canonical URLs (falls hinzugefügt)

## Schritt 8: Kontaktdaten aktualisieren

Aktualisieren Sie die Kontaktdaten in folgenden Dateien:

- `src/components/Footer.jsx`
- `src/pages/Contact.jsx`
- `src/pages/PrivacyPolicy.jsx`
- `src/pages/Impressum.jsx`
- `index.html` (Meta-Tags)

## Schritt 9: Calendly Integration

1. Erstellen Sie einen kostenlosen Account auf [calendly.com](https://calendly.com)
2. Erstellen Sie einen Event-Typ (z.B. "Kostenlose Beratung")
3. Kopieren Sie die Calendly-URL
4. Aktualisieren Sie `src/pages/Contact.jsx`:

```javascript
const calendlyUrl = 'https://calendly.com/IHR-USERNAME/IHR-EVENT-TYP'
```

## Schritt 10: Power BI Dashboard einbetten

1. Öffnen Sie Ihr Power BI Dashboard im Power BI Service
2. Klicken Sie auf **"Einbetten"** → **"Website oder Portal"**
3. Kopieren Sie die Embed-URL
4. Aktualisieren Sie `src/pages/Portfolio.jsx`:

```javascript
const powerBIDashboardUrl = 'https://app.powerbi.com/view?r=IHRE_EMBED_URL'
```

**Wichtig**: Stellen Sie sicher, dass das Dashboard öffentlich zugänglich ist oder die entsprechenden Berechtigungen gesetzt sind.

## Schritt 11: SSL-Zertifikat

Vercel stellt automatisch ein kostenloses SSL-Zertifikat (Let's Encrypt) bereit. 
Dies wird automatisch aktiviert, sobald die Domain korrekt verbunden ist.

## Schritt 12: Finale Checks

- [ ] Website ist unter Ihrer Domain erreichbar
- [ ] HTTPS funktioniert (SSL-Zertifikat aktiv)
- [ ] Alle Seiten laden korrekt
- [ ] Kontaktformular funktioniert
- [ ] Calendly-Integration funktioniert
- [ ] Power BI Dashboard lädt (falls eingebettet)
- [ ] Mobile Ansicht ist korrekt
- [ ] Cookie-Consent erscheint
- [ ] Datenschutzerklärung ist erreichbar
- [ ] Impressum ist erreichbar

## Schritt 13: Google Search Console

1. Gehen Sie zu [Google Search Console](https://search.google.com/search-console)
2. Fügen Sie Ihre Domain hinzu
3. Verifizieren Sie die Domain (via DNS-Eintrag oder HTML-Datei)
4. Reichen Sie Ihre Sitemap ein: `https://www.IHRE-DOMAIN.de/sitemap.xml`

## Schritt 14: Google Analytics (Optional)

Falls Sie Google Analytics verwenden möchten:

1. Erstellen Sie ein Google Analytics 4 Property
2. Fügen Sie den Tracking-Code in `index.html` ein (vor `</head>`)
3. **Wichtig**: Aktualisieren Sie den Cookie-Consent, um Analytics-Cookies zu berücksichtigen

## Troubleshooting

### Domain zeigt nicht auf Vercel

- Überprüfen Sie die DNS-Einstellungen bei Ihrem Domain-Anbieter
- Warten Sie bis zu 48 Stunden (meist schneller)
- Überprüfen Sie die DNS-Einträge mit einem Tool wie [whatsmydns.net](https://www.whatsmydns.net)

### Website lädt nicht

- Überprüfen Sie die Build-Logs in Vercel
- Stellen Sie sicher, dass alle Dependencies installiert sind
- Überprüfen Sie die `vercel.json` Konfiguration

### Calendly lädt nicht

- Überprüfen Sie die Calendly-URL
- Stellen Sie sicher, dass der Event-Typ öffentlich ist
- Testen Sie die URL direkt im Browser

### Power BI Dashboard lädt nicht

- Überprüfen Sie die Embed-URL
- Stellen Sie sicher, dass das Dashboard öffentlich ist oder die Berechtigungen korrekt sind
- Überprüfen Sie die Browser-Konsole auf Fehler

## Support

Bei Fragen oder Problemen:
- Vercel Dokumentation: [vercel.com/docs](https://vercel.com/docs)
- Vercel Support: [vercel.com/support](https://vercel.com/support)

## Kostenübersicht

- **Vercel Hosting**: Kostenlos (Hobby Plan)
- **.de Domain**: Ca. 1-5€/Jahr
- **Calendly**: Kostenlos (Basic Plan)
- **Power BI**: Abhängig von Ihrem Plan

**Gesamt**: Ca. 1-5€/Jahr für Domain-Registrierung
