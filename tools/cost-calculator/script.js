/**
 * Cost Calculator - JavaScript
 * Digitale Dinge GmbH
 */

// Base prices
const BASE_PRICES = {
    web: 8000,
    mobile: 15000,
    both: 20000
};

// Complexity multipliers
const COMPLEXITY = {
    1: { multiplier: 0.7, label: 'Sehr einfach - Wenige Screens, simple Logik' },
    2: { multiplier: 0.85, label: 'Einfach - Grundfunktionen, uberschaubar' },
    3: { multiplier: 1.0, label: 'Standard - Ubliche Funktionalitat' },
    4: { multiplier: 1.3, label: 'Komplex - Viele Features, Integrationen' },
    5: { multiplier: 1.6, label: 'Sehr komplex - Enterprise-Level' }
};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Add event listeners
    document.querySelectorAll('input[name="projectType"]').forEach(input => {
        input.addEventListener('change', calculate);
    });

    document.getElementById('complexity').addEventListener('input', function() {
        updateComplexityDescription(this.value);
        calculate();
    });

    document.querySelectorAll('input[name="features"]').forEach(input => {
        input.addEventListener('change', calculate);
    });

    document.querySelectorAll('input[name="design"]').forEach(input => {
        input.addEventListener('change', calculate);
    });

    document.querySelectorAll('input[name="timeline"]').forEach(input => {
        input.addEventListener('change', calculate);
    });

    // Initial calculation
    calculate();
});

function updateComplexityDescription(value) {
    const desc = COMPLEXITY[value].label;
    document.getElementById('complexityDesc').textContent = desc;
}

function calculate() {
    const breakdown = [];

    // 1. Base price from project type
    const projectType = document.querySelector('input[name="projectType"]:checked').value;
    const basePrice = BASE_PRICES[projectType];
    const typeLabels = { web: 'Web-App', mobile: 'Mobile App', both: 'Web + Mobile' };
    breakdown.push({
        label: `Basis (${typeLabels[projectType]})`,
        value: basePrice
    });

    // 2. Complexity
    const complexity = parseInt(document.getElementById('complexity').value);
    const complexityMultiplier = COMPLEXITY[complexity].multiplier;
    const complexityExtra = Math.round(basePrice * (complexityMultiplier - 1));
    if (complexityExtra !== 0) {
        breakdown.push({
            label: `Komplexitat (${complexity}/5)`,
            value: complexityExtra
        });
    }

    // 3. Features
    let featureCost = 0;
    const selectedFeatures = document.querySelectorAll('input[name="features"]:checked');
    selectedFeatures.forEach(feature => {
        const cost = parseInt(feature.dataset.cost);
        featureCost += cost;
    });
    if (featureCost > 0) {
        breakdown.push({
            label: `Features (${selectedFeatures.length})`,
            value: featureCost
        });
    }

    // 4. Design
    const design = document.querySelector('input[name="design"]:checked');
    const designCost = parseInt(design.dataset.cost);
    if (designCost > 0) {
        const designLabels = { custom: 'Custom Design', premium: 'Premium UX' };
        breakdown.push({
            label: designLabels[design.value],
            value: designCost
        });
    }

    // Calculate subtotal
    let subtotal = (basePrice * complexityMultiplier) + featureCost + designCost;

    // 5. Timeline multiplier
    const timeline = document.querySelector('input[name="timeline"]:checked');
    const timelineMultiplier = parseFloat(timeline.dataset.multiplier);
    if (timelineMultiplier > 1) {
        const timelineExtra = Math.round(subtotal * (timelineMultiplier - 1));
        const timelineLabels = { normal: 'Beschleunigte Timeline', rush: 'Express-Timeline' };
        breakdown.push({
            label: timelineLabels[timeline.value],
            value: timelineExtra
        });
        subtotal *= timelineMultiplier;
    }

    // Round to nearest 500
    const total = Math.round(subtotal / 500) * 500;

    // Calculate range (±15%)
    const lowRange = Math.round((total * 0.85) / 500) * 500;
    const highRange = Math.round((total * 1.2) / 500) * 500;

    // Update UI
    updateUI(total, lowRange, highRange, breakdown);
}

function updateUI(total, lowRange, highRange, breakdown) {
    // Update total price
    document.getElementById('totalPrice').textContent = formatNumber(total);

    // Update range
    document.getElementById('priceRange').textContent =
        `${formatNumber(lowRange)} - ${formatNumber(highRange)} EUR`;

    // Update breakdown
    const breakdownList = document.getElementById('breakdownList');
    breakdownList.innerHTML = breakdown.map(item => `
        <div class="breakdown-item">
            <span>${item.label}</span>
            <span>${item.value >= 0 ? '+' : ''}${formatNumber(item.value)} EUR</span>
        </div>
    `).join('');

    // Update breakdown total
    document.getElementById('breakdownTotal').textContent = `${formatNumber(total)} EUR`;
}

function formatNumber(num) {
    return num.toLocaleString('de-DE');
}

function downloadEstimate() {
    const projectType = document.querySelector('input[name="projectType"]:checked').value;
    const complexity = document.getElementById('complexity').value;
    const features = Array.from(document.querySelectorAll('input[name="features"]:checked')).map(f => f.value);
    const design = document.querySelector('input[name="design"]:checked').value;
    const timeline = document.querySelector('input[name="timeline"]:checked').value;
    const total = document.getElementById('totalPrice').textContent;
    const range = document.getElementById('priceRange').textContent;

    const estimate = {
        generatedAt: new Date().toISOString(),
        tool: 'Cost Calculator',
        configuration: {
            projectType,
            complexity: parseInt(complexity),
            features,
            design,
            timeline
        },
        estimate: {
            total: total + ' EUR',
            range: range
        }
    };

    const blob = new Blob([JSON.stringify(estimate, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kostenschaetzung-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

window.downloadEstimate = downloadEstimate;
