/**
 * Dashboard - JavaScript
 * Digitale Dinge GmbH
 */

let currentFilter = 'all';
let currentData = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadData();
});

function loadData() {
    const prds = JSON.parse(localStorage.getItem('prdData') || 'null');
    const requests = JSON.parse(localStorage.getItem('contactRequests') || '[]');
    const estimates = JSON.parse(localStorage.getItem('costEstimates') || '[]');

    // Combine all data
    const allData = [];

    if (prds) {
        allData.push({
            type: 'prd',
            data: prds,
            name: prds.project?.name || 'Unbenannt',
            email: prds.contact?.email || '-',
            date: prds.metadata?.submittedAt || new Date().toISOString()
        });
    }

    requests.forEach((req, index) => {
        allData.push({
            type: 'request',
            data: req,
            id: `request-${index}`,
            name: req.contact?.name || 'Unbenannt',
            email: req.contact?.email || '-',
            date: req.submittedAt || new Date().toISOString()
        });
    });

    estimates.forEach((est, index) => {
        allData.push({
            type: 'estimate',
            data: est,
            id: `estimate-${index}`,
            name: `Schatzung ${index + 1}`,
            email: '-',
            date: est.generatedAt || new Date().toISOString()
        });
    });

    // Sort by date (newest first)
    allData.sort((a, b) => new Date(b.date) - new Date(a.date));

    // Update stats
    updateStats(prds ? 1 : 0, requests.length, estimates.length);

    // Render table
    renderTable(allData);
}

function updateStats(prdCount, requestCount, estimateCount) {
    document.getElementById('prdCount').textContent = prdCount;
    document.getElementById('requestCount').textContent = requestCount;
    document.getElementById('estimateCount').textContent = estimateCount;
    document.getElementById('totalCount').textContent = prdCount + requestCount + estimateCount;
}

function renderTable(data) {
    const emptyState = document.getElementById('emptyState');
    const dataTable = document.getElementById('dataTable');
    const tableBody = document.getElementById('tableBody');

    // Filter data
    let filteredData = data;
    if (currentFilter !== 'all') {
        const filterMap = { prds: 'prd', requests: 'request', estimates: 'estimate' };
        filteredData = data.filter(item => item.type === filterMap[currentFilter]);
    }

    if (filteredData.length === 0) {
        emptyState.style.display = 'block';
        dataTable.style.display = 'none';
        return;
    }

    emptyState.style.display = 'none';
    dataTable.style.display = 'block';

    tableBody.innerHTML = filteredData.map((item, index) => `
        <tr>
            <td>
                <span class="type-badge type-badge-${item.type}">
                    ${getTypeIcon(item.type)} ${getTypeLabel(item.type)}
                </span>
            </td>
            <td>${escapeHtml(item.name)}</td>
            <td>${escapeHtml(item.email)}</td>
            <td>${formatDate(item.date)}</td>
            <td>
                <div class="table-actions">
                    <button class="action-btn" onclick='viewItem(${JSON.stringify(item).replace(/'/g, "&#39;")})' title="Anzeigen">
                        👁️
                    </button>
                    <button class="action-btn" onclick='downloadItem(${JSON.stringify(item).replace(/'/g, "&#39;")})' title="Herunterladen">
                        📥
                    </button>
                    <button class="action-btn delete" onclick="deleteItem('${item.type}', '${item.id || 0}')" title="Loschen">
                        🗑️
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function getTypeIcon(type) {
    const icons = { prd: '📄', request: '📬', estimate: '💰' };
    return icons[type] || '📋';
}

function getTypeLabel(type) {
    const labels = { prd: 'PRD', request: 'Anfrage', estimate: 'Schatzung' };
    return labels[type] || type;
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('de-DE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function switchTab(tab) {
    currentFilter = tab;

    // Update active tab
    document.querySelectorAll('.tab').forEach(t => {
        t.classList.toggle('active', t.dataset.tab === tab);
    });

    // Reload data with filter
    loadData();
}

function viewItem(item) {
    currentData = item;
    document.getElementById('modalTitle').textContent = `${getTypeLabel(item.type)}: ${item.name}`;
    document.getElementById('modalData').textContent = JSON.stringify(item.data, null, 2);
    document.getElementById('detailModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('detailModal').style.display = 'none';
    currentData = null;
}

function downloadCurrent() {
    if (!currentData) return;
    downloadItem(currentData);
}

function downloadItem(item) {
    const blob = new Blob([JSON.stringify(item.data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${item.type}-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function deleteItem(type, id) {
    if (!confirm('Mochten Sie diesen Eintrag wirklich loschen?')) return;

    if (type === 'prd') {
        localStorage.removeItem('prdData');
    } else if (type === 'request') {
        const index = parseInt(id.replace('request-', ''));
        const requests = JSON.parse(localStorage.getItem('contactRequests') || '[]');
        requests.splice(index, 1);
        localStorage.setItem('contactRequests', JSON.stringify(requests));
    } else if (type === 'estimate') {
        const index = parseInt(id.replace('estimate-', ''));
        const estimates = JSON.parse(localStorage.getItem('costEstimates') || '[]');
        estimates.splice(index, 1);
        localStorage.setItem('costEstimates', JSON.stringify(estimates));
    }

    loadData();
}

function exportAll() {
    const allData = {
        exportedAt: new Date().toISOString(),
        prd: JSON.parse(localStorage.getItem('prdData') || 'null'),
        contactRequests: JSON.parse(localStorage.getItem('contactRequests') || '[]'),
        costEstimates: JSON.parse(localStorage.getItem('costEstimates') || '[]')
    };

    const blob = new Blob([JSON.stringify(allData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dashboard-export-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function clearAll() {
    if (!confirm('Mochten Sie wirklich ALLE Daten loschen? Dies kann nicht ruckgangig gemacht werden.')) return;

    localStorage.removeItem('prdData');
    localStorage.removeItem('contactRequests');
    localStorage.removeItem('costEstimates');

    loadData();
}

// Global functions
window.switchTab = switchTab;
window.viewItem = viewItem;
window.closeModal = closeModal;
window.downloadCurrent = downloadCurrent;
window.downloadItem = downloadItem;
window.deleteItem = deleteItem;
window.exportAll = exportAll;
window.clearAll = clearAll;
