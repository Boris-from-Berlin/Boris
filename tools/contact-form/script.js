/**
 * Contact Form - JavaScript
 * Digitale Dinge GmbH
 */

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Collect form data
        const formData = new FormData(form);
        const data = {
            submittedAt: new Date().toISOString(),
            type: 'contact_request',
            contact: {
                name: formData.get('name'),
                email: formData.get('email'),
                company: formData.get('company'),
                phone: formData.get('phone')
            },
            project: {
                type: formData.get('projectType'),
                description: formData.get('description'),
                budget: formData.get('budget'),
                timeline: formData.get('timeline')
            },
            source: formData.get('source')
        };

        // Store locally
        const requests = JSON.parse(localStorage.getItem('contactRequests') || '[]');
        requests.push(data);
        localStorage.setItem('contactRequests', JSON.stringify(requests));

        // Send to webhook if configured
        if (window.CONTACT_WEBHOOK_URL) {
            fetch(window.CONTACT_WEBHOOK_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            }).catch(console.error);
        }

        // Show success
        form.style.display = 'none';
        document.querySelector('.form-header').style.display = 'none';
        document.getElementById('successMessage').style.display = 'block';
    });
});
