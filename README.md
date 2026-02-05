# PRD Discovery Survey System

Ein vollstandiges System zur Erfassung von Kundenanforderungen und automatisierten PRD-Generierung.

**Entwickelt fur:** Digitale Dinge GmbH
**Version:** 1.0
**Datum:** Februar 2026

---

## Inhaltsverzeichnis

1. [Ubersicht](#ubersicht)
2. [Projektstruktur](#projektstruktur)
3. [Schnellstart](#schnellstart)
4. [Survey-Formular](#survey-formular)
5. [PDF-Generierung](#pdf-generierung)
6. [n8n/Make.com Integration](#n8nmakecom-integration)
7. [Anpassung](#anpassung)
8. [Deployment](#deployment)

---

## Ubersicht

Dieses System ermoglicht:

- **71 strukturierte Fragen** zur vollstandigen PRD-Erfassung
- **Mehrstufiges Formular** mit Progress-Tracking
- **JSON-Datenexport** fur Automation
- **LLM-gestutzte PDF-Generierung** im Unternehmensdesign
- **Webhook-Integration** fur n8n/Make.com Workflows

### Workflow

```
Kunde fullt Survey aus -> JSON wird generiert -> LLM verarbeitet Daten -> PDF wird erstellt -> Kunde erhalt PRD
```

---

## Projektstruktur

```
Boris/
├── survey/                    # Survey-Formular
│   ├── index.html            # Hauptformular (71 Fragen, 13 Sektionen)
│   ├── styles.css            # Professionelles CSS-Design
│   └── script.js             # Formular-Logik & Datenverarbeitung
│
├── pdf-template/             # PDF-Vorlage
│   └── prd-template.html     # HTML-Template mit Platzhaltern
│
├── schemas/                  # Daten-Schemas
│   ├── prd-survey-schema.json       # JSON Schema fur Validierung
│   └── example-survey-response.json # Beispiel-Antwort
│
├── prompts/                  # LLM-Prompts
│   └── prd-generator-prompt.md      # Prompt fur PDF-Generierung
│
├── assets/                   # Statische Assets (Logo, Bilder)
│
└── README.md                 # Diese Datei
```

---

## Schnellstart

### 1. Survey lokal testen

```bash
# Mit Python
cd survey
python -m http.server 8000
# Offne http://localhost:8000

# Oder mit Node.js
npx serve survey
```

### 2. Survey ausfullen

1. Offne das Formular im Browser
2. Fulle alle 13 Sektionen aus
3. Klicke "Fragebogen absenden"
4. Lade JSON herunter

### 3. PDF generieren

1. Offne den LLM-Prompt (`prompts/prd-generator-prompt.md`)
2. Fuge Survey-JSON und HTML-Template ein
3. Lasse LLM das ausgefullte HTML generieren
4. Konvertiere HTML zu PDF

---

## Survey-Formular

### Die 13 Sektionen

| # | Sektion | Fragen | Inhalt |
|---|---------|--------|--------|
| 01 | Projekt-Grundlagen | 1-4 | Titel, Kontakt, Stakeholder |
| 02 | Problem & Zielgruppe | 5-11 | Problem, Personas, Wettbewerb |
| 03 | Vision & Ziele | 12-16 | Vision, KPIs, Timeline |
| 04 | Features | 17-26 | Funktionen, Auth, Rollen |
| 05 | Technische Anforderungen | 27-35 | Plattformen, Performance |
| 06 | Design & UX | 36-42 | Brand, Stil, Accessibility |
| 07 | Datenschutz | 43-48 | DSGVO, Hosting, Encryption |
| 08 | Analytics | 49-51 | Tools, Events, A/B-Tests |
| 09 | Support | 52-55 | Team, Kanale, Updates |
| 10 | Budget | 56-58 | Budget, Team, Skills |
| 11 | Risiken | 59-62 | Technisch, Legal, Projekt |
| 12 | Post-Launch | 63-65 | Growth, Features v2.0 |
| 13 | Zusatzliches | 66-71 | Prototypen, Research, Wichtigstes |

### Fragetypen

- **Text/Textarea**: Freie Eingabe
- **Single Choice (Radio)**: Eine Auswahl
- **Multi Choice (Checkbox)**: Mehrfachauswahl
- **Slider**: Numerische Skala (z.B. Tech-Expertise 1-5)
- **Dynamische Listen**: Stakeholder, Features, Personas hinzufugen
- **Bedingte Felder**: Erscheinen basierend auf Antworten

### Webhook-Konfiguration

Um Daten automatisch an einen Webhook zu senden:

```javascript
// In script.js oder vor dem </body> tag
window.PRD_WEBHOOK_URL = 'https://your-webhook-url.com/endpoint';
```

---

## PDF-Generierung

### Option A: Manuell mit LLM (Claude/ChatGPT)

1. **Survey-JSON kopieren** (aus LocalStorage oder Download)
2. **Prompt verwenden** aus `prompts/prd-generator-prompt.md`
3. **HTML-Template einfugen** aus `pdf-template/prd-template.html`
4. **LLM ausfuhren lassen**
5. **HTML-Ausgabe zu PDF konvertieren**

### Option B: Programmtisch

```javascript
// Node.js Beispiel mit Puppeteer
const puppeteer = require('puppeteer');

async function generatePRD(surveyData, templateHtml) {
    // 1. LLM aufrufen (OpenAI/Anthropic API)
    const filledHtml = await callLLM(surveyData, templateHtml);

    // 2. PDF generieren
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.setContent(filledHtml, { waitUntil: 'networkidle0' });

    const pdf = await page.pdf({
        format: 'A4',
        margin: { top: '20mm', right: '15mm', bottom: '20mm', left: '15mm' },
        printBackground: true
    });

    await browser.close();
    return pdf;
}
```

### PDF-Konvertierungs-Tools

| Tool | Typ | Kosten | Qualitat |
|------|-----|--------|----------|
| Puppeteer | Self-hosted | Kostenlos | Sehr gut |
| wkhtmltopdf | CLI | Kostenlos | Gut |
| PDF.co | API | Pay-per-use | Sehr gut |
| CloudConvert | API | Pay-per-use | Sehr gut |
| DocRaptor | API | Subscription | Exzellent |

---

## n8n/Make.com Integration

### n8n Workflow

```
[Webhook] -> [Set Variables] -> [HTTP Request: Template] -> [OpenAI] -> [Convert HTML to PDF] -> [Send Email]
```

**Workflow-Schritte:**

1. **Webhook Trigger**
   - Methode: POST
   - Empfangt Survey-JSON

2. **Set Variables**
   - `surveyData`: Webhook Body
   - `templateUrl`: URL zum HTML-Template

3. **HTTP Request**
   - GET Template von GitHub/Server

4. **OpenAI/Claude Node**
   - System Prompt: Aus `prd-generator-prompt.md`
   - User Prompt: Survey-Daten + Template

5. **HTML to PDF**
   - Puppeteer oder externe API

6. **Send Email**
   - An: `{{ $json.projectBasics.contact.email }}`
   - Attachment: PDF

### Make.com Scenario

1. **Webhooks: Custom Webhook**
2. **HTTP: Get Template**
3. **OpenAI: Create a Completion**
4. **CloudConvert: Convert a File**
5. **Google Drive: Upload a File**
6. **Gmail: Send an Email**

### Beispiel Webhook Payload

```json
{
  "action": "generate_prd",
  "surveyData": { /* ... Survey JSON ... */ },
  "options": {
    "sendEmail": true,
    "saveToGoogleDrive": true,
    "notifySlack": true
  }
}
```

---

## Anpassung

### Farben andern

In `survey/styles.css`:

```css
:root {
    --color-primary: #2563eb;      /* Hauptfarbe */
    --color-primary-dark: #1e40af;  /* Dunklere Variante */
    --color-primary-light: #3b82f6; /* Hellere Variante */
    --color-success: #10b981;       /* Erfolg/Grn */
    --color-warning: #f59e0b;       /* Warnung/Orange */
    --color-error: #ef4444;         /* Fehler/Rot */
}
```

### Logo andern

In `survey/index.html`:

```html
<div class="logo">
    <img src="assets/your-logo.svg" alt="Ihr Logo">
</div>
```

### Fragen hinzufugen/entfernen

1. HTML in `survey/index.html` bearbeiten
2. Datenverarbeitung in `script.js` anpassen
3. Schema in `schemas/prd-survey-schema.json` aktualisieren
4. PDF-Template in `pdf-template/prd-template.html` anpassen
5. Prompt in `prompts/prd-generator-prompt.md` aktualisieren

### Sprache andern

Alle Texte sind in den HTML/JS-Dateien als Klartext. Fur Mehrsprachigkeit:

1. Texte in JSON-Dateien auslagern
2. Sprach-Switcher implementieren
3. i18n-Library einbinden (optional)

---

## Deployment

### Option 1: Statisches Hosting

Das Survey-Formular ist rein statisch und kann auf jedem Webserver gehostet werden:

- **Netlify**: Drag & Drop des `survey/` Ordners
- **Vercel**: Git-Integration
- **GitHub Pages**: Repository aktivieren
- **AWS S3**: Static Website Hosting

### Option 2: Mit Backend

Fur erweiterte Funktionen (Speicherung, Auth):

```bash
# Beispiel mit Express.js
npm init -y
npm install express cors

# server.js
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('survey'));

app.post('/api/submit', (req, res) => {
    const surveyData = req.body;
    // Speichern, E-Mail senden, etc.
    res.json({ success: true });
});

app.listen(3000);
```

### Umgebungsvariablen

```env
# .env
WEBHOOK_URL=https://your-n8n-instance.com/webhook/xxx
OPENAI_API_KEY=sk-xxx
SMTP_HOST=smtp.example.com
SMTP_USER=user@example.com
SMTP_PASS=xxx
```

---

## Support

Bei Fragen oder Problemen:

- **E-Mail**: hallo@digitaledin.ge
- **Telefon**: +49 3303 53 92 70 80
- **Website**: https://digitaledin.ge

---

## Lizenz

Copyright 2026 Digitale Dinge GmbH. Alle Rechte vorbehalten.

---

*Erstellt mit dem PRD Discovery Survey System v1.0*
