// Set current year
document.getElementById('year').textContent = new Date().getFullYear();
// Simple interactivity: show a toast/log when CTA is clicked
document.getElementById('cta-btn').addEventListener('click', () => {
alert('Thanks for reaching out!');
});
document.querySelectorAll('.view-project').forEach(a => {
a.addEventListener('click', (e) => {
e.preventDefault();
const name = a.dataset.project;
console.log(`Viewed project: ${name}`);
});
});
// Helper to send GA4 events safely
function sendEvent(eventName, params = {}) {
if (typeof gtag === 'function') {
gtag('event', eventName, params);
} else {
console.log('[GA4 pending]', eventName, params);
}
}
// CTA click event
document.getElementById('cta-btn').addEventListener('click', () => {
sendEvent('cta_click', { location: 'header', label:
'Contact Me' });
alert('Thanks for reaching out!');
});
// Project view event
document.querySelectorAll('.view-project').forEach(a =>
{
a.addEventListener('click', (e) => {
e.preventDefault();
const name = a.dataset.project;
sendEvent('project_view', { project_name: name });
alert(`Preview coming soon: ${name}`);
});
});