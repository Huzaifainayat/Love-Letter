// ===========================
// LOVE LETTER TEXT CONTENT
// ===========================
const letterParagraphs = [
    "From the moment our paths crossed, my world began to bloom in colors I never knew existed. Your laughter paints joy across my days, and your kindness turns even silence into poetry.",
    
    "Every time I see your smile, I feel like I've found my favorite place in the universe — right there, in your eyes. You are not just my love; you are the calm after every storm, the light I never want to lose.",
    
    "I built this little corner of the internet just for you — a letter that will never fade, a reminder that someone out there thinks of you in every heartbeat. No words could ever hold the depth of what I feel for you, but I hope these do enough to make you smile.",
    
    "And before I end this letter, I want to say something from the deepest corner of my heart —",
    
    "You are free, completely free. You hold the right to choose, to accept or to walk away. Because real love is never about forcing someone to stay, it's about wanting their happiness, even if it's without you.",
    
    "If you ever feel that I'm not the one for you, I'll understand — truly. Because when someone truly loves, they wish peace and love upon the other soul, no matter the distance.",
    
    "I don't want anything from you except your genuine affection — nothing more, nothing less. I love you purely, sincerely, and deeply from my heart. To me, love means respect, understanding, and being there without demands.",
    
    "I may not make grand promises like others do, but I can promise this one truth —",
    
    "I will always do everything I can to keep you happy."
];

// ===========================
// TYPEWRITER EFFECT
// ===========================
class Typewriter {
    constructor(element, text, speed = 30) {
        this.element = element;
        this.text = text;
        this.speed = speed;
        this.index = 0;
    }
    
    type() {
        return new Promise((resolve) => {
            const typeChar = () => {
                if (this.index < this.text.length) {
                    this.element.textContent += this.text.charAt(this.index);
                    this.index++;
                    setTimeout(typeChar, this.speed);
                } else {
                    resolve();
                }
            };
            typeChar();
        });
    }
}

// ===========================
// FLOATING HEARTS ANIMATION
// ===========================
function createFloatingHeart() {
    const heartsContainer = document.getElementById('heartsContainer');
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    
    // Random heart emoji
    const hearts = ['💕', '💖', '💗', '💝', '💞', '💓', '❤️', '🩷'];
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    
    // Random position
    heart.style.left = Math.random() * 100 + 'vw';
    
    // Random animation duration
    heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
    
    // Random delay
    heart.style.animationDelay = Math.random() * 2 + 's';
    
    // Random size
    const size = Math.random() * 15 + 15;
    heart.style.fontSize = size + 'px';
    
    heartsContainer.appendChild(heart);
    
    // Remove heart after animation completes
    setTimeout(() => {
        heart.remove();
    }, 10000);
}

// Create hearts periodically
function startHeartAnimation() {
    // Create initial batch
    for (let i = 0; i < 8; i++) {
        setTimeout(() => createFloatingHeart(), i * 500);
    }
    
    // Continue creating hearts
    setInterval(createFloatingHeart, 1500);
}

// ===========================
// OPEN LETTER BUTTON
// ===========================
async function openLetter() {
    const openBtn = document.getElementById('openBtn');
    const letterContent = document.getElementById('letterContent');
    const musicToggle = document.getElementById('musicToggle');
    
    // Hide button with fade effect
    openBtn.style.opacity = '0';
    openBtn.style.transform = 'scale(0.8)';
    
    setTimeout(() => {
        openBtn.classList.add('hidden');
        letterContent.classList.add('visible');
        
        // Check if voice message is enabled (music toggle on)
        if (musicToggle.classList.contains('playing')) {
            // Play voice message using Text-to-Speech
            speakMessage("I love you my dear");
        }
        
        // Start typewriter effect for each paragraph
        typeParagraphs();
    }, 300);
}

// ===========================
// TYPE ALL PARAGRAPHS
// ===========================
async function typeParagraphs() {
    for (let i = 0; i < letterParagraphs.length; i++) {
        const paragraph = document.getElementById(`paragraph${i + 1}`);
        const typewriter = new Typewriter(paragraph, letterParagraphs[i], 25);
        await typewriter.type();
        
        // Small pause between paragraphs
        await new Promise(resolve => setTimeout(resolve, 300));
    }
    
    // Show Accept button after letter is fully typed
    setTimeout(() => {
        const acceptBtn = document.getElementById('acceptBtn');
        acceptBtn.classList.add('visible');
    }, 500);
}

// ===========================
// TEXT-TO-SPEECH FUNCTION
// ===========================
function speakMessage(message) {
    // Check if browser supports Speech Synthesis
    if ('speechSynthesis' in window) {
        // Cancel any ongoing speech
        window.speechSynthesis.cancel();
        
        // Create new speech instance
        const utterance = new SpeechSynthesisUtterance(message);
        
        // Configure voice settings
        utterance.rate = 0.9; // Slightly slower for romantic effect
        utterance.pitch = 1.0;
        utterance.volume = 1.0;
        
        // Try to use a female voice if available
        const voices = window.speechSynthesis.getVoices();
        const femaleVoice = voices.find(voice => 
            voice.name.includes('Female') || 
            voice.name.includes('Samantha') ||
            voice.name.includes('Victoria') ||
            voice.name.includes('Microsoft Zira')
        );
        
        if (femaleVoice) {
            utterance.voice = femaleVoice;
        }
        
        // Speak the message
        window.speechSynthesis.speak(utterance);
    } else {
        console.log('Text-to-speech not supported in this browser');
    }
}

// ===========================
// VOICE MESSAGE TOGGLE
// ===========================
function setupMusicToggle() {
    const musicToggle = document.getElementById('musicToggle');
    
    // Start with voice message enabled
    musicToggle.classList.add('playing');
    
    musicToggle.addEventListener('click', () => {
        if (musicToggle.classList.contains('playing')) {
            // Disable voice message
            window.speechSynthesis.cancel(); // Stop any playing speech
            musicToggle.classList.remove('playing');
            musicToggle.style.opacity = '0.5';
        } else {
            // Enable voice message
            musicToggle.classList.add('playing');
            musicToggle.style.opacity = '1';
        }
    });
}

// ===========================
// ADD SPARKLE EFFECT ON MOUSE MOVE
// ===========================
function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'fixed';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.width = '4px';
    sparkle.style.height = '4px';
    sparkle.style.borderRadius = '50%';
    sparkle.style.background = 'radial-gradient(circle, #ff9ec8, transparent)';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '9999';
    sparkle.style.animation = 'sparkle 1s ease-out forwards';
    sparkle.style.boxShadow = '0 0 10px #ff9ec8';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => sparkle.remove(), 1000);
}

// Add sparkle CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkle {
        0% {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
        100% {
            opacity: 0;
            transform: scale(0) translateY(-20px);
        }
    }
`;
document.head.appendChild(style);

let sparkleTimeout;
document.addEventListener('mousemove', (e) => {
    // Throttle sparkle creation
    if (!sparkleTimeout) {
        if (Math.random() > 0.85) {
            createSparkle(e.clientX, e.clientY);
        }
        sparkleTimeout = setTimeout(() => {
            sparkleTimeout = null;
        }, 50);
    }
});

// ===========================
// ADD GLOW TO LETTER CARD ON HOVER
// ===========================
function setupCardHoverEffect() {
    const letterCard = document.querySelector('.letter-card');
    
    letterCard.addEventListener('mouseenter', () => {
        letterCard.style.transform = 'translateY(-5px)';
        letterCard.style.transition = 'transform 0.3s ease';
    });
    
    letterCard.addEventListener('mouseleave', () => {
        letterCard.style.transform = 'translateY(0)';
    });
}

// ===========================
// ACCEPT BUTTON HANDLER
// ===========================
function handleAcceptButton() {
    const acceptBtn = document.getElementById('acceptBtn');
    const flowerOverlay = document.getElementById('flowerOverlay');
    
    // Add loading state
    acceptBtn.classList.add('sending');
    acceptBtn.querySelector('.accept-btn-text').textContent = 'Sending';
    
    // Show flower blooming animation
    setTimeout(() => {
        flowerOverlay.classList.add('active');
    }, 300);
    
    // Send email via EmailJS
    emailjs.send("service_iuiakij", "template_j89osbe", {
        to_name: "Huzaifa",
        message: "She accepted your love ❤️ Congratulations!",
        to_email: "inayathuzaifa6@gmail.com"
    }).then(
        function(response) {
            console.log('Email sent successfully!', response.status, response.text);
            // Wait for flower animation to complete, then redirect
            setTimeout(() => {
                window.location.href = "accept.html";
            }, 3000); // 3 seconds for full bloom
        },
        function(error) {
            console.error('Failed to send email:', error);
            // Redirect anyway even if email fails
            setTimeout(() => {
                window.location.href = "accept.html";
            }, 3000);
        }
    );
}

// ===========================
// INITIALIZE EVERYTHING
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize EmailJS
    emailjs.init("pDEpIwgd1Dj7m-Q73");
    
    // Load voices for Text-to-Speech
    if ('speechSynthesis' in window) {
        // Load voices
        window.speechSynthesis.getVoices();
        
        // Some browsers need this event
        window.speechSynthesis.onvoiceschanged = () => {
            window.speechSynthesis.getVoices();
        };
    }
    
    // Start floating hearts
    startHeartAnimation();
    
    // Setup music toggle
    setupMusicToggle();
    
    // Setup card hover effect
    setupCardHoverEffect();
    
    // Setup open button
    const openBtn = document.getElementById('openBtn');
    openBtn.addEventListener('click', openLetter);
    
    // Setup accept button
    const acceptBtn = document.getElementById('acceptBtn');
    acceptBtn.addEventListener('click', handleAcceptButton);
    
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Console message for your girlfriend 💕
    console.log('%c💕 Welcome to your love letter 💕', 'color: #ff6b9d; font-size: 20px; font-weight: bold;');
    console.log('%cMade with endless love by Huzaifa ✨', 'color: #ff9ec8; font-size: 14px;');
});

// ===========================
// EASTER EGG: KONAMI CODE
// ===========================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Easter egg: Rain more hearts!
        for (let i = 0; i < 30; i++) {
            setTimeout(() => createFloatingHeart(), i * 100);
        }
        konamiCode = [];
    }
});
