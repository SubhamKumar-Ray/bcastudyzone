const scriptURL = 'https://script.google.com/macros/s/AKfycbx761_6FchoKp05elYLPhg8q7muURLuwWGqND3TZKjVwi1YI62vOISFRHmqfG-A4BU3/exec';
const form = document.forms['contact-form'];
const submitBtn = document.getElementById('submit');

// ──────────────────────────────────────────────────────────
// 📂 1. POWERED DRAFT RECOVERY ENGINE (ON PAGE LOAD)
// ──────────────────────────────────────────────────────────
const messageArea = document.querySelector('textarea[name="MESSAGE"]');

if (messageArea) {
    messageArea.value = localStorage.getItem('form_msg_draft') || '';
    messageArea.addEventListener('input', () => {
        localStorage.setItem('form_msg_draft', messageArea.value);
    });
}

// ──────────────────────────────────────────────────────────
// 📨 2. FEEDBACK & SUPPORT FORM SUBMISSION HANDLER
// ──────────────────────────────────────────────────────────
if (form) {
    form.addEventListener('submit', e => {
        e.preventDefault();

        // Anti-Spam Velocity Lock (Max 3 messages per 24 hours)
        const currentTimestamp = Date.now();
        const lastSubmission = localStorage.getItem('last_submission_time');
        const submissionCount = parseInt(localStorage.getItem('submission_today_count') || '0');

        if (lastSubmission && (currentTimestamp - lastSubmission > 24 * 60 * 60 * 1000)) {
            localStorage.setItem('submission_today_count', '0');
        }

        if (submissionCount >= 3) {
            Swal.fire({
                title: 'Submission Limit Exceeded',
                html: '<p style="font-size:16px; color:#555;">To protect our servers from spam, you can only submit up to <b>3 messages every 24 hours</b>.<br><br>Please try again tomorrow or contact support directly.</p>',
                icon: 'warning',
                confirmButtonColor: '#ea580c',
                confirmButtonText: 'Understood'
            });
            return;
        }

        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';

        const nameInput = form.elements['NAME'];
        const mobileInput = form.elements['mobile'].value.trim();
        const emailInput = form.elements['EMAIL'].value.trim();

        // Guard A: Indian Mobile Number Validator
        const phonePattern = /^[6-9]\d{9}$/;
        if (!phonePattern.test(mobileInput)) {
            Swal.fire({
                title: 'Invalid Mobile Number',
                html: '<p style="font-size:16px; color:#555;">Please enter a valid <b>10-digit</b> Indian mobile number starting with 6, 7, 8, or 9.</p>',
                icon: 'warning',
                confirmButtonColor: '#ea580c',
                confirmButtonText: 'Review and Fix',
                background: document.body.classList.contains('dark-mode') ? '#282c35' : '#ffffff',
                color: document.body.classList.contains('dark-mode') ? '#ffffff' : '#130f40'
            });
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<span>Send Message</span> <i class="fas fa-paper-plane"></i>';
            return;
        }

        // Guard B: Standard Email Address Validator
        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailPattern.test(emailInput)) {
            Swal.fire({
                title: 'Invalid Email Address',
                html: '<p style="font-size:16px; color:#555;">The email address provided does not match standard verification formats. Please verify your entry.</p>',
                icon: 'warning',
                confirmButtonColor: '#ea580c',
                confirmButtonText: 'Review and Fix',
                background: document.body.classList.contains('dark-mode') ? '#282c35' : '#ffffff',
                color: document.body.classList.contains('dark-mode') ? '#ffffff' : '#130f40'
            });
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<span>Send Message</span> <i class="fas fa-paper-plane"></i>';
            return;
        }

        // Auto-Capitalize Name Field before submission
        if (nameInput && nameInput.value) {
            nameInput.value = nameInput.value.trim().replace(/\b\w/g, char => char.toUpperCase());
        }

        const formData = new FormData(form);

        fetch(scriptURL, {
            method: 'POST',
            body: formData,
            mode: 'no-cors'
        })
        .then(() => {
            Swal.fire({
                title: 'Submission Successful',
                html: '<p style="font-size:16px; color:#555;">Thank you! Your feedback and academic details have been securely recorded by <b>BCA Study Zone</b>.</p>',
                icon: 'success',
                confirmButtonColor: '#009dff',
                confirmButtonText: 'Acknowledge & Continue',
                background: document.body.classList.contains('dark-mode') ? '#282c35' : '#ffffff',
                color: document.body.classList.contains('dark-mode') ? '#ffffff' : '#130f40',
                allowOutsideClick: false,
                allowEscapeKey: false
            }).then((result) => {
                if (result.isConfirmed) {
                    form.reset();

                    if (!localStorage.getItem('last_submission_time')) {
                        localStorage.setItem('last_submission_time', Date.now().toString());
                    }
                    localStorage.setItem('submission_today_count', (submissionCount + 1).toString());
                    localStorage.removeItem('form_msg_draft');

                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<span>Send Message</span> <i class="fas fa-paper-plane"></i>';
                    window.location.hash = "#about-contact";
                }
            });
        })
        .catch(() => {
            Swal.fire({
                title: 'Transmission Failure',
                text: 'An unexpected database error occurred. Please verify your connection and try again.',
                icon: 'error',
                confirmButtonColor: 'red'
            });
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<span>Send Message</span> <i class="fas fa-paper-plane"></i>';
        });
    });
}
