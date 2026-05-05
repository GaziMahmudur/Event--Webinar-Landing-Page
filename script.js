// ─── NAVBAR SCROLL ───
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ─── MOBILE TOGGLE ───
const mobileToggle = document.getElementById('mobile-toggle');
const navLinks = document.querySelector('.nav-links');
mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// ─── COUNTDOWN JS ───
const TARGET = new Date("2025-06-28T09:00:00");
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const countdownGrid = document.getElementById('countdown');
const liveStatus = document.getElementById('live-status');

function updateCountdown() {
    const diff = TARGET - Date.now();

    if (diff <= 0) {
        countdownGrid.style.display = 'none';
        liveStatus.style.display = 'block';
        return;
    }

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    updateBox(daysEl, days);
    updateBox(hoursEl, hours);
    updateBox(minutesEl, minutes);
    updateBox(secondsEl, seconds);
}

function updateBox(el, val) {
    const current = el.innerText;
    const newVal = val.toString().padStart(2, '0');
    if (current !== newVal) {
        el.innerText = newVal;
        el.classList.remove('flipping');
        void el.offsetWidth; // trigger reflow
        el.classList.add('flipping');
    }
}

setInterval(updateCountdown, 1000);
updateCountdown();

// ─── REVEAL ANIMATIONS ───
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (entry.target.classList.contains('speakers-grid')) {
                const cards = entry.target.querySelectorAll('.speaker-card');
                cards.forEach((card, i) => {
                    setTimeout(() => card.classList.add('visible'), i * 80);
                });
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal, .agenda-item').forEach(el => observer.observe(el));

// ─── FAQ ACCORDION ───
document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
        const isActive = btn.classList.contains('active');
        
        // Close all others
        document.querySelectorAll('.faq-question').forEach(otherBtn => {
            otherBtn.classList.remove('active');
            otherBtn.nextElementSibling.style.maxHeight = null;
        });

        if (!isActive) {
            btn.classList.add('active');
            const answer = btn.nextElementSibling;
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});

// ─── MODAL LOGIC ───
const modal = document.getElementById('register-modal');
const modalClose = document.getElementById('modal-close');
const registerTriggers = document.querySelectorAll('.register-trigger');
const regForm = document.getElementById('registration-form');
const regContent = document.getElementById('registration-form-content');
const successState = document.getElementById('success-state');
const ticketOptions = document.querySelectorAll('.ticket-option');

registerTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    // Reset success state for next time
    setTimeout(() => {
        regContent.style.display = 'block';
        successState.style.display = 'none';
        regForm.reset();
    }, 300);
};

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

ticketOptions.forEach(opt => {
    opt.addEventListener('click', () => {
        ticketOptions.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
    });
});

regForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById('submit-btn');
    submitBtn.innerText = 'Registering...';
    submitBtn.disabled = true;

    setTimeout(() => {
        regContent.style.display = 'none';
        successState.style.display = 'flex';
        submitBtn.innerText = 'Confirm Registration →';
        submitBtn.disabled = false;
    }, 1800);
});

// ─── NAV ACTIVE HIGHLIGHT ───
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.style.color = '';
        if (item.getAttribute('href').slice(1) === current) {
            item.style.color = 'var(--indigo)';
        }
    });
});
