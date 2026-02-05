/**
 * PRD Generator - JavaScript
 * Digitale Dinge GmbH
 */

let currentStep = 1;
const totalSteps = 5;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
    initCharCounter();
    initFormSubmit();
});

// Navigation
function nextStep() {
    if (currentStep < totalSteps) {
        // Mark current step as completed
        document.querySelector(`.step[data-step="${currentStep}"]`).classList.add('completed');

        // Hide current step
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');

        // Show next step
        currentStep++;
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');

        updateProgress();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function prevStep() {
    if (currentStep > 1) {
        // Hide current step
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');

        // Remove completed from previous
        document.querySelector(`.step[data-step="${currentStep - 1}"]`).classList.remove('completed');

        // Show previous step
        currentStep--;
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');

        updateProgress();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function updateProgress() {
    // Update progress bar
    const progress = (currentStep / totalSteps) * 100;
    document.getElementById('progressBar').style.width = progress + '%';

    // Update step counter
    document.getElementById('currentStep').textContent = currentStep;

    // Update step indicators
    document.querySelectorAll('.step').forEach((step, index) => {
        step.classList.toggle('active', index + 1 === currentStep);
    });

    // Update buttons
    document.getElementById('prevBtn').disabled = currentStep === 1;

    if (currentStep === totalSteps) {
        document.getElementById('nextBtn').style.display = 'none';
        document.getElementById('submitBtn').style.display = 'inline-flex';
    } else {
        document.getElementById('nextBtn').style.display = 'inline-flex';
        document.getElementById('submitBtn').style.display = 'none';
    }
}

// Character Counter
function initCharCounter() {
    const summaryInput = document.querySelector('input[name="projectSummary"]');
    const summaryCount = document.getElementById('summaryCount');

    if (summaryInput && summaryCount) {
        summaryInput.addEventListener('input', function() {
            summaryCount.textContent = this.value.length;
        });
    }
}

// Feature Management
function addFeature(containerId, inputName) {
    const container = document.getElementById(containerId);
    const item = document.createElement('div');
    item.className = 'feature-item';
    item.innerHTML = `
        <input type="text" class="form-input" name="${inputName}" placeholder="Feature beschreiben...">
        <button type="button" class="btn-remove" onclick="removeFeature(this)">×</button>
    `;
    container.appendChild(item);
}

function removeFeature(button) {
    const container = button.closest('.feature-list');
    if (container.children.length > 1) {
        button.closest('.feature-item').remove();
    }
}

// Form Submit
function initFormSubmit() {
    const form = document.getElementById('prdForm');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Collect form data
        const formData = new FormData(form);
        const data = {
            metadata: {
                submittedAt: new Date().toISOString(),
                tool: 'PRD Generator',
                version: '2.0'
            },
            project: {
                name: formData.get('projectName'),
                summary: formData.get('projectSummary'),
                company: formData.get('company')
            },
            contact: {
                name: formData.get('contactName'),
                email: formData.get('contactEmail'),
                phone: formData.get('phone')
            },
            problem: {
                statement: formData.get('problemStatement'),
                targetUsers: formData.getAll('targetUsers'),
                targetSize: formData.get('targetSize'),
                competitors: formData.get('competitors'),
                uniqueValue: formData.get('uniqueValue')
            },
            features: {
                mustHave: formData.getAll('mustHave[]').filter(f => f.trim()),
                niceToHave: formData.getAll('niceToHave[]').filter(f => f.trim()),
                loginRequired: formData.get('loginRequired'),
                capabilities: formData.getAll('features')
            },
            technical: {
                platforms: formData.getAll('platforms'),
                integrations: formData.get('integrations'),
                concurrentUsers: formData.get('concurrentUsers'),
                compliance: formData.getAll('compliance'),
                hosting: formData.get('hosting')
            },
            details: {
                launchDate: formData.get('launchDate'),
                budget: formData.get('budget'),
                designStyle: formData.get('designStyle'),
                hasDesigns: formData.get('hasDesigns'),
                priority: formData.get('priority'),
                notes: formData.get('notes')
            }
        };

        // Store data
        localStorage.setItem('prdData', JSON.stringify(data));

        // Show success
        document.getElementById('prdForm').style.display = 'none';
        document.querySelector('.progress-wrapper').style.display = 'none';
        document.getElementById('successMessage').style.display = 'block';

        // Send to webhook if configured
        if (window.PRD_WEBHOOK_URL) {
            fetch(window.PRD_WEBHOOK_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            }).catch(console.error);
        }
    });
}

// Download JSON
function downloadJSON() {
    const data = localStorage.getItem('prdData');
    if (!data) return;

    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prd-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Global functions
window.nextStep = nextStep;
window.prevStep = prevStep;
window.addFeature = addFeature;
window.removeFeature = removeFeature;
window.downloadJSON = downloadJSON;
