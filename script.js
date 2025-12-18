// Menu scrolling function
function scrollMenu(direction) {
    const menuGrid = document.getElementById('menuGrid');
    const scrollAmount = 300;
    
    if (direction === 'left') {
        menuGrid.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth'
        });
    } else if (direction === 'right') {
        menuGrid.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    }
}

// Contact form validation and submit animation
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        clearMessage();

        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const mobile = form.mobile.value.trim();
        const people = parseInt(form.people.value, 10) || 0;
        const table = form.table.value.trim();
        const message = form.message.value.trim();

        // Basic validation
        if (!name) return showError('Please enter your name.');
        if (!validateEmail(email)) return showError('Please enter a valid email.');
        if (!validateMobile(mobile)) return showError('Please enter a valid mobile number.');
        if (people < 1) return showError('Please enter number of people (at least 1).');

        // Simulate sending and show success animation
        showSuccess('Sending...');
        form.querySelector('button[type="submit"]').disabled = true;

        setTimeout(() => {
            showSuccess('Reservation sent. We will contact you soon!');
            form.reset();
            form.querySelector('button[type="submit"]').disabled = false;
        }, 900);
    });

    function showError(text) {
        formMessage.classList.add('error');
        formMessage.textContent = text;
    }

    function showSuccess(text) {
        formMessage.classList.remove('error');
        formMessage.textContent = text;
    }

    function clearMessage() {
        formMessage.classList.remove('error');
        formMessage.textContent = '';
    }

    function validateEmail(email) {
        // simple regex
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function validateMobile(mobile) {
        // allow digits, spaces, + and - ; require at least 7 digits
        const digits = mobile.replace(/[^0-9]/g, '');
        return digits.length >= 7 && digits.length <= 15;
    }
});
