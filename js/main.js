// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
navToggle.addEventListener('click', () => nav.classList.toggle('open'));

// Close mobile nav on link click
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

// Current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Basic contact form handler (replace with real backend / email service)
function handleSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const name = form.name.value.trim();
  alert(`Thank you${name ? ', ' + name : ''}! Your enquiry has been recorded. We will contact you shortly.`);
  form.reset();
  return false;
}
