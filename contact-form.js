(() => {
  'use strict';
  const form = document.querySelector('.contact-form');
  if (!form) return;
  const key = form.elements.namedItem('access_key');
  const button = form.querySelector('[type=submit]');
  const status = document.querySelector('#contact-status');
  if (!key.value || key.value === 'YOUR_WEB3FORMS_ACCESS_KEY') return;
  button.disabled = false;
  status.textContent = '';
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    button.disabled = true;
    status.textContent = 'Sending…';
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error('Submission not accepted');
      form.reset();
      status.textContent = 'Thanks! Your message has been sent.';
    } catch {
      status.textContent = 'Couldn’t confirm delivery. Please try again in a moment or reach out on GitHub.';
    } finally {
      button.disabled = false;
    }
  });
})();
