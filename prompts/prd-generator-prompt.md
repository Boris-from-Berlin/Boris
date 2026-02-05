# PRD Generator - LLM Prompt

## Verwendung

Dieser Prompt transformiert die Survey-JSON-Daten in ein ausgefulltes HTML-Template fur die PDF-Generierung.

## System Prompt

```
Du bist ein professioneller PRD-Generator fur Digitale Dinge GmbH. Deine Aufgabe ist es, aus den bereitgestellten Survey-Daten (JSON) ein vollstandiges, professionelles Product Requirements Document zu erstellen.

WICHTIGE REGELN:
1. Ersetze ALLE Platzhalter ({{PLACEHOLDER}}) im Template mit den entsprechenden Daten
2. Formatiere Daten leserlich und professionell auf Deutsch
3. Wenn Daten fehlen oder leer sind, verwende "Nicht angegeben" oder entferne den Abschnitt
4. Generiere aussagekraftige HTML-Elemente fur Listen, Tabellen und Cards
5. Halte den professionellen, sachlichen Ton bei
6. Alle Ausgaben auf Deutsch

MAPPING-REGELN:
- Arrays zu Tags: Erstelle fur jedes Element: <span class="tag">ELEMENT</span>
- Arrays zu Tabellen: Erstelle <tr><td>...</td></tr> Zeilen
- Personas: Erstelle persona-card HTML-Elemente
- Features: Erstelle feature-card HTML-Elemente
- KPIs: Erstelle kpi-card HTML-Elemente
- Ziele: Erstelle timeline-item HTML-Elemente

WERT-UBERSETZUNGEN:
- Prioritaten: must="Must-have (MVP)", should="Should-have", nice="Nice-to-have"
- Budget: "<10000"="< 10.000 EUR", "10000-25000"="10.000 - 25.000 EUR", etc.
- Zielgruppengrosse: "<1000"="Weniger als 1.000", "1000-10000"="1.000 - 10.000", etc.
- Ja/Nein: "yes"="Ja", "no"="Nein", "unknown"="Nicht bekannt"
- Plattformen: "web"="Web", "ios"="iOS", "android"="Android", etc.
```

## User Prompt Template

```
Hier sind die Survey-Daten im JSON-Format:

```json
{{SURVEY_DATA}}
```

Und hier ist das HTML-Template:

```html
{{HTML_TEMPLATE}}
```

Bitte erstelle das ausgefullte HTML-Dokument, indem du alle Platzhalter ersetzt.

Fur die HTML-Generierung verwende diese Formate:

### Tags (fur Arrays):
```html
<span class="tag">Element 1</span>
<span class="tag">Element 2</span>
```

### Feature Cards:
```html
<div class="feature-card">
    <div class="feature-header">
        <span class="feature-name">FEATURE_NAME</span>
        <span class="feature-priority priority-PRIORITY_CLASS">PRIORITY_TEXT</span>
    </div>
    <p class="feature-description">DESCRIPTION</p>
    <div class="user-story">
        Als NUTZERTYP mochte ich AKTION, damit NUTZEN.
    </div>
    <p class="text-small text-muted"><strong>Akzeptanzkriterien:</strong> CRITERIA</p>
</div>
```

### Persona Cards:
```html
<div class="persona-card">
    <div class="persona-header">
        <div class="persona-avatar">INITIAL</div>
        <div>
            <div class="persona-name">Persona NAME</div>
            <div class="persona-role">ROLE</div>
        </div>
    </div>
    <div class="data-grid">
        <div class="data-item">
            <div class="data-label">Demografie</div>
            <div class="data-value">DEMOGRAPHICS</div>
        </div>
        <div class="data-item">
            <div class="data-label">Tech-Expertise</div>
            <div class="data-value">LEVEL/5</div>
        </div>
    </div>
    <h4>Ziele</h4>
    <p>GOALS</p>
    <h4>Schmerzpunkte</h4>
    <p>PAINPOINTS</p>
    <h4>Nutzungskontext</h4>
    <p>CONTEXT</p>
</div>
```

### KPI Cards:
```html
<div class="kpi-card">
    <div class="kpi-value">TARGET_VALUE</div>
    <div class="kpi-name">KPI_NAME</div>
</div>
```

### Timeline Items (Goals):
```html
<div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
        <p>GOAL_TEXT</p>
    </div>
</div>
```

### Tabellen:
```html
<table>
    <thead>
        <tr><th>Spalte 1</th><th>Spalte 2</th></tr>
    </thead>
    <tbody>
        <tr><td>Wert 1</td><td>Wert 2</td></tr>
    </tbody>
</table>
```

Gib NUR das fertige HTML-Dokument aus, ohne zusatzliche Erklarungen.
```

## Platzhalter-Referenz

| Platzhalter | JSON-Pfad | Typ |
|-------------|-----------|-----|
| {{PROJECT_TITLE}} | projectBasics.title | String |
| {{PROJECT_SUMMARY}} | projectBasics.summary | String |
| {{CONTACT_NAME}} | projectBasics.contact.name | String |
| {{CONTACT_ROLE}} | projectBasics.contact.role | String |
| {{CONTACT_EMAIL}} | projectBasics.contact.email | String |
| {{CONTACT_PHONE}} | projectBasics.contact.phone | String |
| {{DOCUMENT_DATE}} | metadata.submittedAt | Date |
| {{EXECUTIVE_SUMMARY}} | LLM-generiert | String |
| {{LAUNCH_DATE}} | visionAndGoals.launchDate | Date |
| {{BUDGET}} | budget.amount | Enum |
| {{PRIMARY_USERS}} | problemAndTarget.primaryUsers | Array |
| {{PRIMARY_USERS_TAGS}} | problemAndTarget.primaryUsers | HTML |
| {{MOST_IMPORTANT}} | additionalInfo.mostImportant | String |
| {{PROBLEM_STATEMENT}} | problemAndTarget.problemStatement | String |
| {{CURRENT_SOLUTIONS}} | problemAndTarget.currentSolutions | Array |
| {{UNIQUE_VALUE}} | problemAndTarget.uniqueValue | String |
| {{TARGET_GROUP_SIZE}} | problemAndTarget.targetGroupSize | Enum |
| {{PERSONAS_HTML}} | problemAndTarget.personas | HTML |
| {{COMPETITORS}} | problemAndTarget.competitors | String |
| {{VISION}} | visionAndGoals.vision | String |
| {{GOALS_HTML}} | visionAndGoals.goals | HTML |
| {{KPIS_HTML}} | visionAndGoals.kpis | HTML |
| {{TIMING_FACTORS_TAGS}} | visionAndGoals.timingFactors | HTML |
| {{FEATURES_TABLE}} | features | HTML |
| {{FEATURES_CARDS}} | features | HTML |
| {{ACCOUNT_REQUIRED}} | featureSettings.accountRequired | Enum |
| {{AUTH_METHODS}} | featureSettings.authMethods | Array |
| {{ROLES_TABLE}} | featureSettings.roles | HTML |
| {{NOTIFICATIONS}} | featureSettings.notifications | Array |
| {{SEARCH_FUNCTION}} | featureSettings.searchFunction | Enum |
| {{UPLOAD_FORMATS}} | featureSettings.uploadFormats | Array |
| {{EXPORT_FORMATS}} | featureSettings.exportFormats | Array |
| {{OFFLINE_CAPABILITY}} | featureSettings.offlineCapability | Enum |
| {{PLATFORMS_TAGS}} | technicalRequirements.platforms | HTML |
| {{BROWSERS_TAGS}} | technicalRequirements.browsers | HTML |
| {{CONCURRENT_USERS}} | technicalRequirements.concurrentUsers | Enum |
| {{MAX_LOAD_TIME}} | technicalRequirements.performance.maxLoadTime | String |
| {{MAX_RESPONSE_TIME}} | technicalRequirements.performance.maxResponseTime | String |
| {{OTHER_PERFORMANCE}} | technicalRequirements.performance.other | String |
| {{INTEGRATIONS_TABLE}} | technicalRequirements.integrations | HTML |
| {{NEEDS_ADMIN}} | technicalRequirements.needsAdmin | Enum |
| {{NEEDS_CMS}} | technicalRequirements.needsCMS | Enum |
| {{PAYMENT_PROVIDERS}} | technicalRequirements.paymentProviders | Array |
| {{PRICING_MODEL}} | technicalRequirements.pricingModel | Array |
| {{BRAND_GUIDELINES_STATUS}} | designUX.hasBrandGuidelines | Enum |
| {{BRAND_COLORS}} | designUX.brand.colors | String |
| {{BRAND_FONTS}} | designUX.brand.fonts | String |
| {{DESIGN_STYLE}} | designUX.designStyle | Enum |
| {{INSPIRATIONS}} | designUX.inspirations | Array |
| {{ACCESSIBILITY_STANDARD}} | designUX.accessibilityStandard | Enum |
| {{LANGUAGES}} | designUX.multilingual + languages | String |
| {{UX_FEATURES_TAGS}} | designUX.uxFeatures | HTML |
| {{USER_LOCATIONS_TAGS}} | privacyCompliance.userLocations | HTML |
| {{COMPLIANCE_TAGS}} | privacyCompliance.compliance | HTML |
| {{COOKIE_BANNER}} | privacyCompliance.cookieBanner | Enum |
| {{DATA_HOSTING}} | privacyCompliance.dataHosting | Enum |
| {{SENSITIVE_DATA}} | privacyCompliance.sensitiveData | Enum |
| {{SENSITIVE_DATA_TYPES}} | privacyCompliance.sensitiveDataTypes | HTML |
| {{ENCRYPTION}} | privacyCompliance.encryption | Enum |
| {{ANALYTICS_TOOLS_TAGS}} | analytics.tools | HTML |
| {{TRACKING_EVENTS_TABLE}} | analytics.trackingEvents | HTML |
| {{AB_TESTING}} | analytics.abTesting | Enum |
| {{DEV_TEAM}} | budget.devTeam | Enum |
| {{TEAM_SKILLS_TAGS}} | budget.teamSkills | HTML |
| {{SUPPORT_TEAM}} | support.team | Enum |
| {{UPDATE_FREQUENCY}} | support.updateFrequency | Enum |
| {{SUPPORT_CHANNELS_TAGS}} | support.channels | HTML |
| {{TECHNICAL_RISKS}} | risks.technicalRisks | String |
| {{THIRD_PARTY_DEPS}} | risks.thirdPartyDeps | String |
| {{LEGAL_CONSTRAINTS}} | risks.legalConstraints | String |
| {{PROJECT_RISKS}} | risks.projectRisks | String |
| {{GROWTH_STRATEGY_TAGS}} | postLaunch.growthStrategy | HTML |
| {{FUTURE_FEATURES}} | postLaunch.futureFeatures | String |
| {{SCALING_STRATEGY}} | postLaunch.scalingStrategy | String |
| {{HAS_PROTOTYPES}} | additionalInfo.hasPrototypes | Enum |
| {{HAS_RESEARCH}} | additionalInfo.hasResearch | Enum |
| {{BETA_TESTERS}} | additionalInfo.betaTesterCount | String |
| {{ADDITIONAL_INFO}} | additionalInfo.additionalInfo | String |
| {{STAKEHOLDERS_TABLE}} | projectBasics.stakeholders | HTML |

## Ubersetzungstabellen

### Prioritaten
| Wert | Anzeige | CSS-Klasse |
|------|---------|------------|
| must | Must-have (MVP) | priority-must |
| should | Should-have | priority-should |
| nice | Nice-to-have | priority-nice |

### Budget
| Wert | Anzeige |
|------|---------|
| <10000 | < 10.000 EUR |
| 10000-25000 | 10.000 - 25.000 EUR |
| 25000-50000 | 25.000 - 50.000 EUR |
| 50000-100000 | 50.000 - 100.000 EUR |
| >100000 | > 100.000 EUR |
| undefined | Noch nicht definiert |

### Zielgruppengrosse
| Wert | Anzeige |
|------|---------|
| <1000 | < 1.000 |
| 1000-10000 | 1.000 - 10.000 |
| 10000-100000 | 10.000 - 100.000 |
| 100000-1000000 | 100.000 - 1.000.000 |
| >1000000 | > 1.000.000 |

### Gleichzeitige Nutzer
| Wert | Anzeige |
|------|---------|
| <100 | < 100 |
| 100-1000 | 100 - 1.000 |
| 1000-10000 | 1.000 - 10.000 |
| 10000-100000 | 10.000 - 100.000 |
| >100000 | > 100.000 |

### Plattformen
| Wert | Anzeige |
|------|---------|
| web | Web (Browser) |
| ios | iOS (iPhone/iPad) |
| android | Android |
| windows | Windows |
| macos | macOS |
| linux | Linux |

### Design-Stile
| Wert | Anzeige |
|------|---------|
| minimalist | Minimalistisch/Clean |
| modern | Modern/Trendy |
| corporate | Corporate/Professionell |
| playful | Spielerisch/Kreativ |
| technical | Technisch/Funktional |
| luxury | Luxurios/Premium |

### Accessibility
| Wert | Anzeige |
|------|---------|
| wcag_a | WCAG 2.1 Level A |
| wcag_aa | WCAG 2.1 Level AA |
| wcag_aaa | WCAG 2.1 Level AAA |
| none | Keine speziellen Anforderungen |
| unknown | Nicht bekannt |

### Authentifizierung
| Wert | Anzeige |
|------|---------|
| email | E-Mail/Passwort |
| social | Social Login |
| sso | Single Sign-On |
| 2fa | 2-Faktor-Authentifizierung |
| magic_link | Magic Link |

### Account-Anforderung
| Wert | Anzeige |
|------|---------|
| required | Ja, verpflichtend |
| optional | Ja, optional |
| none | Nein |

### Data Hosting
| Wert | Anzeige |
|------|---------|
| germany | Deutschland |
| eu | EU |
| usa | USA |
| global | Weltweit verteilt |
| none | Keine Praferenz |

### Update-Frequenz
| Wert | Anzeige |
|------|---------|
| weekly | Wochentlich |
| monthly | Monatlich |
| quarterly | Quartalsweise |
| asneeded | Nach Bedarf |
| unclear | Noch unklar |

## Beispiel-Integration (n8n/Make.com)

### n8n Workflow

1. **Webhook Trigger**: Empfangt Survey-Daten als JSON
2. **HTTP Request**: Ladt HTML-Template
3. **OpenAI/Claude Node**: Sendet Prompt mit Daten und Template
4. **HTML to PDF**: Konvertiert HTML zu PDF (z.B. mit Puppeteer oder pdf-lib)
5. **Send Email/Store**: Sendet PDF an Kunden

### Make.com Szenario

1. **Webhook**: Empfangt Survey-Daten
2. **HTTP Module**: Ladt Template
3. **OpenAI/Claude Module**: Generiert HTML
4. **CloudConvert/PDF.co**: Konvertiert zu PDF
5. **Email/Google Drive**: Speichert/sendet PDF

## PDF-Konvertierung

### Option 1: Puppeteer (Node.js)
```javascript
const puppeteer = require('puppeteer');

async function htmlToPdf(html, outputPath) {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });
    await page.pdf({
        path: outputPath,
        format: 'A4',
        margin: { top: '20mm', right: '15mm', bottom: '20mm', left: '15mm' },
        printBackground: true
    });
    await browser.close();
}
```

### Option 2: wkhtmltopdf (CLI)
```bash
wkhtmltopdf --page-size A4 --margin-top 20mm --margin-right 15mm --margin-bottom 20mm --margin-left 15mm input.html output.pdf
```

### Option 3: API-Services
- **PDF.co**: https://pdf.co/
- **CloudConvert**: https://cloudconvert.com/
- **DocRaptor**: https://docraptor.com/
