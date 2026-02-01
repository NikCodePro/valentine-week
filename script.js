/* ===== CONFIGURATION - PERSONALIZE HERE ===== */
const CONFIG = {
    // Names
    friendName: "Jaanvi",    // Her name
    yourName: "Yours Forever", // Your name

    // Romantic Reasons
    reasons: [
        {
            emoji: "👋",
            title: "That First Day",
            description: "When we first met in college, I had no idea you'd become the person I'd look forward to seeing every single day."
        },
        {
            emoji: "📚",
            title: "Our Exam Drama",
            description: "The way we panic before every exam together... 'Did you study?' 'No, did you?' 'Nope!' 😂 Best pre-exam ritual ever!"
        },
        {
            emoji: "☕",
            title: "Post-Exam Coffee Therapy",
            description: "That tradition of hitting the cafe right after exams to either celebrate or forget our mistakes. Either way, it's always fun with you!"
        },
        {
            emoji: "🍔",
            title: "Canteen Chronicles",
            description: "Our random canteen trips, sharing food, and those deep conversations over chai. Simple moments that mean everything."
        },
        {
            emoji: "😂",
            title: "Inside Jokes Galore",
            description: "We have so many inside jokes now that I can't even talk to anyone else without wanting to tell you about it first!"
        },
        {
            emoji: "🛕",
            title: "Temple Visits",
            description: "Those peaceful temple visits together... who knew spirituality could come with so much laughter and fun?"
        },
        {
            emoji: "💭",
            title: "You Just Get Me",
            description: "Somewhere between all the exams, coffee dates, and random adventures, you became my favorite person."
        }
    ],

    // Funny escape messages for the No button
    escapeMessages: [
        "Oops! That button seems to be running away... 🏃‍♂️",
        "Nice try, but my love is faster! ⚡",
        "The button says: 'I can't let you say no!' 💕",
        "Error 404: 'No' option not found 😏",
        "That button is on Team Yes! 🎉",
        "My heart rejected your 'No' request 💖",
        "Come on... you know you want to say yes! 🥺",
        "The universe says it has to be YES! ✨"
    ]
};

/* ===== DOM ELEMENTS ===== */
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const elements = {
    sections: $$('.section'),
    envelope: $('#envelope'),
    letter: $('#letter'),
    ringBox: $('#ringBox'),
    musicBtn: $('#musicBtn'),
    bgMusic: $('#bgMusic'),
    heartsContainer: $('#heartsContainer'),
    particlesContainer: $('#particles'),
    reasonsSlider: $('#reasonsSlider'),
    sliderDots: $('#sliderDots'),
    progressBar: $('#progressBar'),
    confettiContainer: $('#confettiContainer'),
    escapeMessage: $('#escapeMessage'),
    noBtn: $('#noBtn'),
    yesBtn: $('#yesBtn')
};

/* ===== STATE ===== */
let state = {
    currentSection: 0,
    currentReason: 0,
    reasonsInterval: null,
    isMusicPlaying: false,
    noButtonAttempts: 0
};

/* ===== INITIALIZATION ===== */
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    updatePersonalization();
    createAmbientParticles();
    createFloatingHearts();
    initializeReasons();
    setupEventListeners();
    setupThoughtsForm();
    setupFinalForm();
}

function updatePersonalization() {
    $$('.friend-name').forEach(el => el.textContent = CONFIG.friendName);
    $$('.your-name').forEach(el => el.textContent = CONFIG.yourName);
    $$('.recipient-name').forEach(el => el.textContent = CONFIG.friendName);
}

/* ===== AMBIENT EFFECTS ===== */
function createAmbientParticles() {
    const container = elements.particlesContainer;
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animationDuration = 10 + Math.random() * 10 + 's';
        container.appendChild(particle);
    }
}

function createFloatingHearts() {
    const hearts = ['💕', '💖', '💗', '💓', '❤️', '🩷', '💘', '💝'];

    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (16 + Math.random() * 16) + 'px';
        heart.style.animationDuration = (10 + Math.random() * 5) + 's';

        elements.heartsContainer.appendChild(heart);

        setTimeout(() => heart.remove(), 15000);
    }, 600);
}

/* ===== SECTION NAVIGATION ===== */
function goToSection(index) {
    elements.sections.forEach((section, i) => {
        section.classList.toggle('active', i === index);
    });
    
    state.currentSection = index;
    
    // Section-specific triggers
    
    // Index 6: Feelings & Screenshot (Light Confetti)
    if (index === 6) { 
        createConfetti();
    }
    
    // Index 8: Grand Celebration (Full Fireworks)
    if (index === 8) { 
        startCelebration(); 
    }
}

/* ===== HER THOUGHTS FORM ===== */
function setupThoughtsForm() {
    const form = $('#thoughtsForm');
    const textarea = $('#thoughtsInput');
    const charCount = $('#charCount');
    const sendingStatus = $('#sendingStatus');

    // Character counter
    if (textarea && charCount) {
        textarea.addEventListener('input', () => {
            const count = textarea.value.length;
            charCount.textContent = `${count} characters`;

            if (count >= 10) {
                charCount.style.color = 'var(--rose-primary)';
            } else {
                charCount.style.color = 'var(--text-muted)';
            }
        });
    }

    // Form submission
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const thoughts = textarea.value.trim();

            if (thoughts.length < 10) {
                alert('Please write at least 10 characters 💕');
                return;
            }

            // Show loading
            sendingStatus.classList.add('active');

            // Save locally as backup first
            localStorage.setItem('jaanvi_thoughts', JSON.stringify({
                thoughts: thoughts,
                timestamp: new Date().toISOString()
            }));

            // PHONE NUMBER - REPLACE THIS
            const phoneNumber = "9193257838"; // Enter your number here (e.g., 919876543210)

            // Show loading briefly just for effect
            sendingStatus.classList.add('active');

            // Save locally as backup
            localStorage.setItem('jaanvi_thoughts', JSON.stringify({
                thoughts: thoughts,
                timestamp: new Date().toISOString()
            }));

            // Wait just 1 second for smooth UX
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Create WhatsApp Link
            const encodedMessage = encodeURIComponent(`*💭 Jaanvi's Thoughts:*\n\n${thoughts}\n\n_~ Sent from Valentine Website_ 🌹`);
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

            // Open WhatsApp in background/new tab
            window.open(whatsappUrl, '_blank');

            // Immediately continue flow
            sendingStatus.classList.remove('active');
            goToSection(5);
        });
    }
}

/* ===== FINAL MESSAGE FORM ===== */
function setupFinalForm() {
    const form = $('#finalForm');
    const textarea = $('#finalInput');
    
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const message = textarea.value.trim();
            
            if (message.length < 2) {
                alert('Please write a message! 💕');
                return;
            }
            
            // PHONE NUMBER - REPLACE THIS
            const phoneNumber = "9193257838"; 
            
            // Save locally
            localStorage.setItem('jaanvi_final_message', message);
            
            // Create WhatsApp Link
            const encodedMessage = encodeURIComponent(`*💌 Jaanvi's FINAL Promise:*\n\n"${message}"\n\n_~ Happy Valentine's Day!_ 💖`);
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
            
            // Open WhatsApp
            window.open(whatsappUrl, '_blank');
            
            // Go to grand finale immediately
            goToSection(8);
        });
    }
}

/* ===== ENVELOPE INTERACTION ===== */
function openEnvelope() {
    elements.envelope.classList.add('open');

    // Try to start music
    if (!state.isMusicPlaying) {
        toggleMusic();
    }

    // Navigate after animation (increased time for smoother experience)
    setTimeout(() => goToSection(1), 3500);
}

/* ===== REASONS CAROUSEL ===== */
function initializeReasons() {
    const slider = elements.reasonsSlider;
    const dots = elements.sliderDots;

    // Create reason cards
    CONFIG.reasons.forEach((reason, index) => {
        const card = document.createElement('div');
        card.className = 'reason-card' + (index === 0 ? ' active' : '');
        card.innerHTML = `
            <div class="reason-emoji">${reason.emoji}</div>
            <h3 class="reason-title">${reason.title}</h3>
            <p class="reason-description">${reason.description}</p>
        `;
        slider.appendChild(card);

        // Create dot
        const dot = document.createElement('div');
        dot.className = 'slider-dot' + (index === 0 ? ' active' : '');
        dot.addEventListener('click', () => showReason(index));
        dots.appendChild(dot);
    });

    // NO auto-advance - user controls it manually
    updateProgressBar();
    updateNavigationButtons();
}

function showReason(index) {
    const cards = $$('.reason-card');
    const dots = $$('.slider-dot');

    // Exit current
    cards[state.currentReason].classList.remove('active');
    cards[state.currentReason].classList.add('exit');
    dots[state.currentReason].classList.remove('active');

    // Clean up exit class
    setTimeout(() => {
        cards[state.currentReason].classList.remove('exit');
    }, 600);

    // Enter new
    state.currentReason = index;
    cards[index].classList.add('active');
    dots[index].classList.add('active');

    updateProgressBar();
    updateNavigationButtons();
}

function updateProgressBar() {
    const progress = ((state.currentReason + 1) / CONFIG.reasons.length) * 100;
    elements.progressBar.style.width = progress + '%';
}

function updateNavigationButtons() {
    const prevBtn = $('#prevBtn');
    const nextBtn = $('#nextBtn');
    const galleryBtn = $('#btnToGallery');

    // Disable Previous if on first card
    if (prevBtn) prevBtn.disabled = (state.currentReason === 0);

    // Disable Next if on last card
    if (nextBtn) nextBtn.disabled = (state.currentReason === CONFIG.reasons.length - 1);

    // Show "Our Memories" button only on the last card
    if (galleryBtn) {
        if (state.currentReason === CONFIG.reasons.length - 1) {
            galleryBtn.classList.add('visible');
        } else {
            galleryBtn.classList.remove('visible');
        }
    }
}

function goToPrevReason() {
    if (state.currentReason > 0) {
        showReason(state.currentReason - 1);
    }
}

function goToNextReason() {
    if (state.currentReason < CONFIG.reasons.length - 1) {
        showReason(state.currentReason + 1);
    }
}

/* ===== ESCAPING NO BUTTON ===== */
function setupNoButton() {
    const btn = elements.noBtn;

    const escape = (e) => {
        e.preventDefault();
        state.noButtonAttempts++;

        // Calculate safe random position
        const btnWidth = btn.offsetWidth;
        const btnHeight = btn.offsetHeight;
        const maxX = window.innerWidth - btnWidth - 20;
        const maxY = window.innerHeight - btnHeight - 20;

        const newX = Math.max(20, Math.random() * maxX);
        const newY = Math.max(100, Math.random() * maxY);

        // Move button
        btn.style.position = 'fixed';
        btn.style.left = newX + 'px';
        btn.style.top = newY + 'px';
        btn.style.zIndex = '1000';
        btn.style.transition = 'none';

        // Show funny message
        const msgIndex = (state.noButtonAttempts - 1) % CONFIG.escapeMessages.length;
        elements.escapeMessage.textContent = CONFIG.escapeMessages[msgIndex];

        // Make Yes button grow slightly to encourage clicking it
        const currentScale = 1 + (state.noButtonAttempts * 0.05);
        if (currentScale < 1.5) { // Cap at 1.5x size
            elements.yesBtn.style.transform = `scale(${currentScale})`;
        }

        // Ensure NO button stays VISIBLE and FULL SIZE
        btn.style.transform = 'scale(1)';
        btn.style.opacity = '1';

        // Advanced Funny Messages
        if (state.noButtonAttempts > 5) {
            const funMessages = [
                "You can't catch me! 🏃‍♂️",
                "I'm slippery! 🐍",
                "Just click YES! 💖",
                "Nope, still here! 😜",
                "Team Yes all the way! 🎉"
            ];
            elements.escapeMessage.textContent = funMessages[state.noButtonAttempts % funMessages.length];
        }
    };

    btn.addEventListener('mouseenter', escape);
    btn.addEventListener('touchstart', escape, { passive: false });
    btn.addEventListener('click', escape);
}

/* ===== CELEBRATION ===== */
function startCelebration() {
    createConfetti();

    // Multiple confetti bursts
    setTimeout(() => createConfetti(), 500);
    setTimeout(() => createConfetti(), 1000);
    setTimeout(() => createConfetti(), 2000);
}

function createConfetti() {
    const colors = [
        '#ff6b9d', '#ff8fab', '#ffc2d1',
        '#e63975', '#d4a853', '#f5d89a',
        '#69f0ae', '#00c853', '#ff4081'
    ];

    const shapes = ['square', 'rectangle', 'circle'];

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';

            // Random properties
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDuration = (3 + Math.random() * 2) + 's';
            confetti.style.animationDelay = Math.random() * 0.5 + 's';

            // Random shape
            const shape = shapes[Math.floor(Math.random() * shapes.length)];
            if (shape === 'circle') {
                confetti.style.borderRadius = '50%';
            } else if (shape === 'rectangle') {
                confetti.style.width = '6px';
                confetti.style.height = '16px';
            }

            elements.confettiContainer.appendChild(confetti);

            setTimeout(() => confetti.remove(), 5000);
        }, i * 30);
    }
}

/* ===== MUSIC CONTROL ===== */
function toggleMusic() {
    const music = elements.bgMusic;
    const btn = elements.musicBtn;

    if (state.isMusicPlaying) {
        music.pause();
        btn.classList.remove('playing');
        btn.innerHTML = '<span class="music-icon">🎵</span><span class="music-text">Play Music</span>';
    } else {
        music.volume = 0.4;
        music.play().then(() => {
            btn.classList.add('playing');
            btn.innerHTML = '<span class="music-icon">🎵</span><span class="music-text">Playing...</span>';
        }).catch(err => {
            console.log('Music autoplay blocked:', err);
        });
    }

    state.isMusicPlaying = !state.isMusicPlaying;
}

/* ===== EVENT LISTENERS ===== */
function setupEventListeners() {
    // Envelope
    elements.envelope.addEventListener('click', openEnvelope);

    // Navigation buttons
    $('#btnToReasons').addEventListener('click', () => {
        goToSection(2);
    });

    $('#btnToGallery').addEventListener('click', () => {
        goToSection(3);
    });

    $('#btnToThoughts').addEventListener('click', () => {
        goToSection(4);
    });

    // Reasons navigation buttons
    const prevBtn = $('#prevBtn');
    const nextBtn = $('#nextBtn');

    if (prevBtn) {
        prevBtn.addEventListener('click', goToPrevReason);
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', goToNextReason);
    }

    // Proposal buttons
    elements.yesBtn.addEventListener('click', () => {
        goToSection(6);
    });

    // Feelings to Final Message
    const btnToFinal = $('#btnToFinal');
    if (btnToFinal) {
        btnToFinal.addEventListener('click', () => {
            goToSection(7);
        });
    }

    setupNoButton();

    // Replay
    $('#replayBtn').addEventListener('click', () => {
        location.reload();
    });

    // Music
    elements.musicBtn.addEventListener('click', toggleMusic);
}
