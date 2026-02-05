/**
 * PRD Discovery Survey - JavaScript
 * Digitale Dinge GmbH
 */

// State
let currentSection = 1;
const totalSections = 13;
let featureCount = 1;
let personaCount = 1;
let goalCount = 1;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
    initCharCounters();
    initConditionalFields();
    initFormSubmit();
});

// Navigation
function changeSection(direction) {
    const sections = document.querySelectorAll('.form-section');
    const currentSectionEl = sections[currentSection - 1];

    // Validate current section before moving forward
    if (direction > 0 && !validateSection(currentSectionEl)) {
        return;
    }

    // Hide current section
    currentSectionEl.classList.remove('active');

    // Update section number
    currentSection += direction;

    // Show new section
    sections[currentSection - 1].classList.add('active');

    // Update navigation buttons
    updateNavigation();
    updateProgress();

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateNavigation() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');

    prevBtn.disabled = currentSection === 1;

    if (currentSection === totalSections) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-flex';
    } else {
        nextBtn.style.display = 'inline-flex';
        submitBtn.style.display = 'none';
    }
}

function updateProgress() {
    const progressFill = document.getElementById('progressFill');
    const currentSectionEl = document.getElementById('currentSection');

    const progress = (currentSection / totalSections) * 100;
    progressFill.style.width = progress + '%';
    currentSectionEl.textContent = currentSection;
}

// Validation
function validateSection(section) {
    const requiredFields = section.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.classList.add('error');
            field.addEventListener('input', function() {
                this.classList.remove('error');
            }, { once: true });
        }
    });

    // Check if at least one checkbox is selected for required groups
    const requiredCheckboxGroups = section.querySelectorAll('.checkbox-group[data-required="true"]');
    requiredCheckboxGroups.forEach(group => {
        const checked = group.querySelectorAll('input[type="checkbox"]:checked');
        if (checked.length === 0) {
            isValid = false;
            group.classList.add('error');
        }
    });

    if (!isValid) {
        // Guide user to the first error
        const firstError = section.querySelector('.error');
        if (firstError) {
            firstError.focus();
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    return isValid;
}

// Character Counters
function initCharCounters() {
    const summaryInput = document.getElementById('projectSummary');
    const summaryCount = document.getElementById('summaryCount');

    if (summaryInput && summaryCount) {
        summaryInput.addEventListener('input', function() {
            summaryCount.textContent = this.value.length;
        });
    }

    const problemInput = document.getElementById('problemStatement');
    const problemCount = document.getElementById('problemCount');

    if (problemInput && problemCount) {
        problemInput.addEventListener('input', function() {
            problemCount.textContent = this.value.length;
        });
    }
}

// Conditional Fields
function initConditionalFields() {
    const conditionalElements = document.querySelectorAll('[data-condition]');

    conditionalElements.forEach(el => {
        const conditionName = el.dataset.condition;
        const conditionValues = el.dataset.values.split(',');

        // Find all inputs with this name
        const inputs = document.querySelectorAll(`[name="${conditionName}"], [name="${conditionName}[]"]`);

        inputs.forEach(input => {
            input.addEventListener('change', function() {
                updateConditionalField(el, conditionName, conditionValues);
            });
        });

        // Initial check
        updateConditionalField(el, conditionName, conditionValues);
    });
}

function updateConditionalField(el, conditionName, conditionValues) {
    const inputs = document.querySelectorAll(`[name="${conditionName}"]:checked, [name="${conditionName}[]"]:checked`);
    let shouldShow = false;

    inputs.forEach(input => {
        if (conditionValues.includes(input.value)) {
            shouldShow = true;
        }
    });

    if (shouldShow) {
        el.classList.add('visible');
    } else {
        el.classList.remove('visible');
    }
}

// Dynamic List Functions
function addStakeholder() {
    const container = document.getElementById('stakeholders');
    const entry = document.createElement('div');
    entry.className = 'stakeholder-entry';
    entry.innerHTML = `
        <input type="text" name="stakeholder_name[]" placeholder="Name">
        <input type="text" name="stakeholder_role[]" placeholder="Rolle">
        <input type="text" name="stakeholder_responsibility[]" placeholder="Verantwortungsbereich">
        <button type="button" class="btn-remove" onclick="removeEntry(this)" aria-label="Eintrag entfernen">-</button>
    `;
    container.appendChild(entry);
}

function addPersona() {
    personaCount++;
    const container = document.getElementById('personas');
    const card = document.createElement('div');
    card.className = 'persona-card';
    card.innerHTML = `
        <h4>Persona ${personaCount}</h4>
        <div class="persona-fields">
            <div class="input-wrapper">
                <label>Berufsbezeichnung/Rolle</label>
                <input type="text" name="persona_role[]" placeholder="z.B. Marketing Manager">
            </div>
            <div class="input-wrapper">
                <label>Alter/Demografie</label>
                <input type="text" name="persona_demo[]" placeholder="z.B. 30-45 Jahre">
            </div>
            <div class="input-wrapper">
                <label>Technische Expertise (1-5)</label>
                <input type="range" name="persona_tech[]" min="1" max="5" value="3" class="slider">
                <div class="slider-labels">
                    <span>Anfanger</span>
                    <span>Experte</span>
                </div>
            </div>
            <div class="input-wrapper full-width">
                <label>Hauptziele/Motivationen</label>
                <textarea name="persona_goals[]" rows="2" placeholder="Was mochte diese Person erreichen?"></textarea>
            </div>
            <div class="input-wrapper full-width">
                <label>Schmerzpunkte</label>
                <textarea name="persona_painpoints[]" rows="2" placeholder="Welche Probleme hat diese Person?"></textarea>
            </div>
            <div class="input-wrapper full-width">
                <label>Typischer Nutzungskontext</label>
                <input type="text" name="persona_context[]" placeholder="z.B. Im Buro, unterwegs, abends zuhause">
            </div>
        </div>
        <button type="button" class="btn-remove" style="margin-top: 1rem;" onclick="removePersona(this)">Persona entfernen</button>
    `;
    container.appendChild(card);
}

function removePersona(btn) {
    if (confirm('Möchten Sie diese Persona wirklich entfernen?')) {
        btn.closest('.persona-card').remove();
    }
}

function addGoal() {
    goalCount++;
    const container = document.getElementById('goals');
    const entry = document.createElement('div');
    entry.className = 'goal-entry';
    entry.innerHTML = `
        <span class="goal-number">${goalCount}</span>
        <input type="text" name="goals[]" required placeholder="Ziel eingeben...">
        <button type="button" class="btn-remove" onclick="removeEntry(this)" aria-label="Eintrag entfernen">-</button>
    `;
    container.appendChild(entry);
}

function addFeature() {
    featureCount++;
    const container = document.getElementById('features');
    const card = document.createElement('div');
    card.className = 'feature-card';
    card.innerHTML = `
        <div class="feature-header">
            <h4>Feature ${featureCount}</h4>
            <button type="button" class="btn-remove" onclick="removeFeature(this)">Entfernen</button>
        </div>
        <div class="feature-fields">
            <div class="input-wrapper">
                <label>Feature-Name</label>
                <input type="text" name="feature_name[]" placeholder="z.B. Benutzerregistrierung">
            </div>
            <div class="input-wrapper full-width">
                <label>Beschreibung</label>
                <textarea name="feature_description[]" rows="2" placeholder="Was macht dieses Feature?"></textarea>
            </div>
            <div class="input-wrapper">
                <label>Prioritat</label>
                <select name="feature_priority[]" class="priority-select">
                    <option value="must">Must-have (MVP)</option>
                    <option value="should">Should-have</option>
                    <option value="nice">Nice-to-have</option>
                </select>
            </div>
            <div class="input-wrapper full-width">
                <label>User Story</label>
                <div class="user-story">
                    <span>Als</span>
                    <input type="text" name="feature_user[]" placeholder="[Nutzertyp]">
                    <span>mochte ich</span>
                    <input type="text" name="feature_action[]" placeholder="[Aktion]">
                    <span>, damit</span>
                    <input type="text" name="feature_benefit[]" placeholder="[Nutzen]">
                </div>
            </div>
            <div class="input-wrapper full-width">
                <label>Akzeptanzkriterien</label>
                <textarea name="feature_criteria[]" rows="2" placeholder="Wann ist dieses Feature erfolgreich umgesetzt?"></textarea>
            </div>
        </div>
    `;
    container.appendChild(card);
}

function removeFeature(btn) {
    if (confirm('Möchten Sie dieses Feature wirklich entfernen?')) {
        btn.closest('.feature-card').remove();
    }
}

function addRole() {
    const container = document.getElementById('roles');
    const entry = document.createElement('div');
    entry.className = 'role-entry';
    entry.innerHTML = `
        <input type="text" name="role_name[]" placeholder="Rollenname">
        <input type="text" name="role_permissions[]" placeholder="Berechtigungen">
        <button type="button" class="btn-remove" onclick="removeEntry(this)" aria-label="Eintrag entfernen">-</button>
    `;
    container.appendChild(entry);
}

function addIntegration() {
    const container = document.getElementById('integrations');
    const entry = document.createElement('div');
    entry.className = 'integration-entry';
    entry.innerHTML = `
        <input type="text" name="integration_system[]" placeholder="System/API">
        <input type="text" name="integration_purpose[]" placeholder="Zweck der Integration">
        <select name="integration_flow[]">
            <option value="bidirectional">Bidirektional</option>
            <option value="import">Nur Import</option>
            <option value="export">Nur Export</option>
        </select>
        <button type="button" class="btn-remove" onclick="removeEntry(this)" aria-label="Eintrag entfernen">-</button>
    `;
    container.appendChild(entry);
}

function addInspiration() {
    const container = document.getElementById('inspirations');
    const entry = document.createElement('div');
    entry.className = 'inspiration-entry';
    entry.innerHTML = `
        <input type="url" name="inspirations[]" placeholder="https://example.com">
        <button type="button" class="btn-remove" onclick="removeEntry(this)" aria-label="Eintrag entfernen">-</button>
    `;
    container.appendChild(entry);
}

function addTrackingEvent() {
    const container = document.getElementById('trackingEvents');
    const entry = document.createElement('div');
    entry.className = 'event-entry';
    entry.innerHTML = `
        <input type="text" name="trackingEvents[]" placeholder="z.B. Button Click, Form Submit, Page View">
        <button type="button" class="btn-remove" onclick="removeEntry(this)" aria-label="Eintrag entfernen">-</button>
    `;
    container.appendChild(entry);
}

function removeEntry(btn) {
    btn.closest('.stakeholder-entry, .role-entry, .integration-entry, .goal-entry, .event-entry, .inspiration-entry').remove();
}

// Form Submit
function initFormSubmit() {
    const form = document.getElementById('prdSurvey');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Validate last section
        const lastSection = document.querySelector('.form-section[data-section="13"]');
        if (!validateSection(lastSection)) {
            return;
        }

        // Collect form data
        const formData = collectFormData();

        // Store data
        localStorage.setItem('prdSurveyData', JSON.stringify(formData));

        // Show success message
        document.getElementById('prdSurvey').style.display = 'none';
        document.querySelector('.form-navigation').style.display = 'none';
        document.querySelector('.progress-container').style.display = 'none';
        document.getElementById('successMessage').style.display = 'block';

        // Send data to webhook (if configured)
        sendToWebhook(formData);
    });
}

function collectFormData() {
    const form = document.getElementById('prdSurvey');
    const formData = new FormData(form);
    const data = {
        metadata: {
            submittedAt: new Date().toISOString(),
            version: '1.0'
        },
        projectBasics: {},
        problemAndTarget: {},
        visionAndGoals: {},
        features: [],
        technicalRequirements: {},
        designUX: {},
        privacyCompliance: {},
        analytics: {},
        support: {},
        budget: {},
        risks: {},
        postLaunch: {},
        additionalInfo: {}
    };

    // Project Basics (Section 1)
    data.projectBasics = {
        title: formData.get('projectTitle'),
        summary: formData.get('projectSummary'),
        contact: {
            name: formData.get('contactName'),
            role: formData.get('contactRole'),
            email: formData.get('contactEmail'),
            phone: formData.get('contactPhone')
        },
        stakeholders: collectArrayData(['stakeholder_name[]', 'stakeholder_role[]', 'stakeholder_responsibility[]'],
            ['name', 'role', 'responsibility'])
    };

    // Problem & Target Group (Section 2)
    data.problemAndTarget = {
        problemStatement: formData.get('problemStatement'),
        currentSolutions: formData.getAll('currentSolution[]'),
        existingSoftware: formData.get('existingSoftware'),
        currentSolutionOther: formData.get('currentSolutionOther'),
        primaryUsers: formData.getAll('primaryUsers[]'),
        primaryUsersOther: formData.get('primaryUsersOther'),
        personas: collectPersonas(),
        targetGroupSize: formData.get('targetGroupSize'),
        competitors: formData.get('competitors'),
        uniqueValue: formData.get('uniqueValue')
    };

    // Vision & Goals (Section 3)
    data.visionAndGoals = {
        vision: formData.get('vision'),
        goals: formData.getAll('goals[]').filter(g => g.trim()),
        kpis: collectKPIs(formData),
        launchDate: formData.get('launchDate'),
        timingFactors: formData.getAll('timingFactors[]'),
        timingFactorsOther: formData.get('timingFactorsOther')
    };

    // Features (Section 4)
    data.features = collectFeatures();
    data.featureSettings = {
        accountRequired: formData.get('accountRequired'),
        authMethods: formData.getAll('authMethods[]'),
        authMethodsOther: formData.get('authMethodsOther'),
        hasRoles: formData.get('hasRoles'),
        roles: collectArrayData(['role_name[]', 'role_permissions[]'], ['name', 'permissions']),
        notifications: formData.getAll('notifications[]'),
        notificationsOther: formData.get('notificationsOther'),
        canUpload: formData.get('canUpload'),
        uploadFormats: formData.getAll('uploadFormats[]'),
        uploadFormatsOther: formData.get('uploadFormatsOther'),
        canExport: formData.get('canExport'),
        exportFormats: formData.getAll('exportFormats[]'),
        exportFormatsOther: formData.get('exportFormatsOther'),
        searchFunction: formData.get('searchFunction'),
        offlineCapability: formData.get('offlineCapability')
    };

    // Technical Requirements (Section 5)
    data.technicalRequirements = {
        platforms: formData.getAll('platforms[]'),
        browsers: formData.getAll('browsers[]'),
        browsersOther: formData.get('browsersOther'),
        concurrentUsers: formData.get('concurrentUsers'),
        performance: {
            maxLoadTime: formData.get('maxLoadTime'),
            maxResponseTime: formData.get('maxResponseTime'),
            other: formData.get('otherPerformance')
        },
        hasIntegrations: formData.get('hasIntegrations'),
        integrations: collectArrayData(['integration_system[]', 'integration_purpose[]', 'integration_flow[]'],
            ['system', 'purpose', 'flow']),
        needsAdmin: formData.get('needsAdmin'),
        adminFeatures: formData.get('adminFeatures'),
        needsCMS: formData.get('needsCMS'),
        cmsFeatures: formData.getAll('cmsFeatures[]'),
        cmsFeaturesOther: formData.get('cmsFeaturesOther'),
        hasPayments: formData.get('hasPayments'),
        paymentProviders: formData.getAll('paymentProviders[]'),
        paymentProvidersOther: formData.get('paymentProvidersOther'),
        pricingModel: formData.getAll('pricingModel[]'),
        pricingModelOther: formData.get('pricingModelOther')
    };

    // Design & UX (Section 6)
    data.designUX = {
        hasBrandGuidelines: formData.get('hasBrandGuidelines'),
        brand: {
            logo: formData.get('brandLogo'),
            colors: formData.get('brandColors'),
            fonts: formData.get('brandFonts'),
            styleGuideUrl: formData.get('styleGuideUrl')
        },
        inspirations: formData.getAll('inspirations[]').filter(i => i.trim()),
        designStyle: formData.get('designStyle'),
        accessibilityStandard: formData.get('accessibilityStandard'),
        multilingual: formData.get('multilingual'),
        languages: formData.get('languages'),
        uxFeatures: formData.getAll('uxFeatures[]'),
        uxFeaturesOther: formData.get('uxFeaturesOther')
    };

    // Privacy & Compliance (Section 7)
    data.privacyCompliance = {
        userLocations: formData.getAll('userLocations[]'),
        userLocationsOther: formData.get('userLocationsOther'),
        compliance: formData.getAll('compliance[]'),
        complianceIndustry: formData.get('complianceIndustry'),
        cookieBanner: formData.get('cookieBanner'),
        dataHosting: formData.get('dataHosting'),
        sensitiveData: formData.get('sensitiveData'),
        sensitiveDataTypes: formData.getAll('sensitiveDataTypes[]'),
        sensitiveDataOther: formData.get('sensitiveDataOther'),
        encryption: formData.get('encryption')
    };

    // Analytics (Section 8)
    data.analytics = {
        tools: formData.getAll('analyticsTools[]'),
        toolsOther: formData.get('analyticsToolsOther'),
        trackingEvents: formData.getAll('trackingEvents[]').filter(e => e.trim()),
        abTesting: formData.get('abTesting')
    };

    // Support (Section 9)
    data.support = {
        team: formData.get('supportTeam'),
        channels: formData.getAll('supportChannels[]'),
        bugTracking: formData.get('bugTracking'),
        bugTrackingTool: formData.get('bugTrackingTool'),
        updateFrequency: formData.get('updateFrequency')
    };

    // Budget (Section 10)
    data.budget = {
        amount: formData.get('budget'),
        devTeam: formData.get('devTeam'),
        devTeamAgency: formData.get('devTeamAgency'),
        teamSkills: formData.getAll('teamSkills[]')
    };

    // Risks (Section 11)
    data.risks = {
        technicalRisks: formData.get('technicalRisks'),
        hasThirdPartyDeps: formData.get('hasThirdPartyDeps'),
        thirdPartyDeps: formData.get('thirdPartyDeps'),
        legalConstraints: formData.get('legalConstraints'),
        projectRisks: formData.get('projectRisks')
    };

    // Post-Launch (Section 12)
    data.postLaunch = {
        growthStrategy: formData.getAll('growthStrategy[]'),
        futureFeatures: formData.get('futureFeatures'),
        scalingStrategy: formData.get('scalingStrategy')
    };

    // Additional Info (Section 13)
    data.additionalInfo = {
        hasPrototypes: formData.get('hasPrototypes'),
        prototypesUrl: formData.get('prototypesUrl'),
        hasResearch: formData.get('hasResearch'),
        researchUrl: formData.get('researchUrl'),
        hasBetaTesters: formData.get('hasBetaTesters'),
        betaTesterCount: formData.get('betaTesterCount'),
        additionalInfo: formData.get('additionalInfo'),
        referralSource: formData.get('referralSource'),
        referralSourceOther: formData.get('referralSourceOther'),
        mostImportant: formData.get('mostImportant')
    };

    return data;
}

function collectArrayData(fieldNames, keys) {
    const result = [];
    const form = document.getElementById('prdSurvey');
    const firstField = form.querySelectorAll(`[name="${fieldNames[0]}"]`);

    firstField.forEach((_, index) => {
        const item = {};
        fieldNames.forEach((fieldName, fieldIndex) => {
            const fields = form.querySelectorAll(`[name="${fieldName}"]`);
            if (fields[index]) {
                item[keys[fieldIndex]] = fields[index].value;
            }
        });
        if (Object.values(item).some(v => v && v.trim())) {
            result.push(item);
        }
    });

    return result;
}

function collectPersonas() {
    const personas = [];
    const cards = document.querySelectorAll('.persona-card');

    cards.forEach((card, index) => {
        const persona = {
            role: card.querySelector('[name="persona_role[]"]')?.value || '',
            demographics: card.querySelector('[name="persona_demo[]"]')?.value || '',
            techExpertise: card.querySelector('[name="persona_tech[]"]')?.value || '3',
            goals: card.querySelector('[name="persona_goals[]"]')?.value || '',
            painPoints: card.querySelector('[name="persona_painpoints[]"]')?.value || '',
            context: card.querySelector('[name="persona_context[]"]')?.value || ''
        };
        if (persona.role || persona.goals || persona.painPoints) {
            personas.push(persona);
        }
    });

    return personas;
}

function collectFeatures() {
    const features = [];
    const cards = document.querySelectorAll('.feature-card');

    cards.forEach(card => {
        const feature = {
            name: card.querySelector('[name="feature_name[]"]')?.value || '',
            description: card.querySelector('[name="feature_description[]"]')?.value || '',
            priority: card.querySelector('[name="feature_priority[]"]')?.value || 'should',
            userStory: {
                user: card.querySelector('[name="feature_user[]"]')?.value || '',
                action: card.querySelector('[name="feature_action[]"]')?.value || '',
                benefit: card.querySelector('[name="feature_benefit[]"]')?.value || ''
            },
            acceptanceCriteria: card.querySelector('[name="feature_criteria[]"]')?.value || ''
        };
        if (feature.name) {
            features.push(feature);
        }
    });

    return features;
}

function collectKPIs(formData) {
    const kpis = [];
    const selectedKPIs = formData.getAll('kpis[]');

    const kpiMap = {
        'active_users': { name: 'Anzahl aktiver Nutzer', targetField: 'kpi_active_users_target' },
        'conversion': { name: 'Conversion Rate', targetField: 'kpi_conversion_target' },
        'revenue': { name: 'Revenue/MRR', targetField: 'kpi_revenue_target' },
        'engagement': { name: 'User Engagement', targetField: 'kpi_engagement_target' },
        'nps': { name: 'NPS/Kundenzufriedenheit', targetField: 'kpi_nps_target' },
        'task_completion': { name: 'Task Completion Rate', targetField: 'kpi_task_target' },
        'time_to_value': { name: 'Time-to-Value', targetField: 'kpi_ttv_target' },
        'other': { name: formData.get('kpi_other_name') || 'Sonstiges', targetField: 'kpi_other_target' }
    };

    selectedKPIs.forEach(kpi => {
        if (kpiMap[kpi]) {
            kpis.push({
                type: kpi,
                name: kpiMap[kpi].name,
                target: formData.get(kpiMap[kpi].targetField) || ''
            });
        }
    });

    return kpis;
}

// Download JSON
function downloadJSON() {
    const data = localStorage.getItem('prdSurveyData');
    if (!data) {
        alert('Keine Daten gefunden.');
        return;
    }

    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prd-survey-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Send to Webhook (for n8n/Make.com integration)
function sendToWebhook(data) {
    const webhookUrl = window.PRD_WEBHOOK_URL || null;

    if (!webhookUrl) {
        console.log('No webhook URL configured. Data stored locally.');
        return;
    }

    fetch(webhookUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Webhook request failed');
        }
        console.log('Data sent to webhook successfully');
    })
    .catch(error => {
        console.error('Error sending to webhook:', error);
    });
}

// Expose functions globally
window.changeSection = changeSection;
window.addStakeholder = addStakeholder;
window.addPersona = addPersona;
window.removePersona = removePersona;
window.addGoal = addGoal;
window.addFeature = addFeature;
window.removeFeature = removeFeature;
window.addRole = addRole;
window.addIntegration = addIntegration;
window.addInspiration = addInspiration;
window.addTrackingEvent = addTrackingEvent;
window.removeEntry = removeEntry;
window.downloadJSON = downloadJSON;
