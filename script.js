// script.js
// Custom JavaScript for Harsh Sarode Portfolio

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll for navigation links
    document.querySelectorAll('a.nav-link').forEach(function(link) {
        link.addEventListener('click', function(e) {
            if (this.hash) {
                e.preventDefault();
                const target = document.querySelector(this.hash);
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 70,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Simple form validation for contact form
    const form = document.querySelector('section#contact form');
    if (form) {
        form.addEventListener('submit', function(e) {
            const name = form.querySelector('#name').value.trim();
            const email = form.querySelector('#email').value.trim();
            const message = form.querySelector('#message').value.trim();
            if (!name || !email || !message) {
                e.preventDefault();
                alert('Please fill in all fields before submitting.');
            }
        });
    }
});
