// PASSWORD LOCK
function checkPassword() {
    const correctPassword = "2025-10-18";
    const input = document.getElementById("password").value;

    if (input === correctPassword) {
        document.getElementById("lockScreen").style.display = "none";
        document.getElementById("mainMenu").classList.remove("hidden");
        document.querySelector('.music-player').classList.remove('hidden');

        const music = document.getElementById("bgMusic");
        music.play();
        fadeInMusic(music);

        // Wait for music to start before animations
        music.onplay = () => {
            startTyping();
            startHearts();
        };

    } else {
        alert("Wrong password 😢");
    }
}

// NAVIGATION FUNCTIONS
function showSection(sectionName) {
    // Hide main menu
    document.getElementById("mainMenu").classList.add("hidden");
    
    // Hide all sections
    const sections = document.querySelectorAll(".section");
    sections.forEach(section => section.classList.add("hidden"));
    
    // Show selected section
    if (sectionName === "pictures") {
        document.getElementById("picturesSection").classList.remove("hidden");
    } else if (sectionName === "letter") {
        document.getElementById("letterSection").classList.remove("hidden");
    } else if (sectionName === "compilation") {
        document.getElementById("compilationSection").classList.remove("hidden");
    } else if (sectionName === "story") {
        document.getElementById("storySection").classList.remove("hidden");
    } else if (sectionName === "dreams") {
        document.getElementById("dreamsSection").classList.remove("hidden");
    }
}

function backToMenu() {
    // Hide all sections
    const sections = document.querySelectorAll(".section");
    sections.forEach(section => section.classList.add("hidden"));
    
    // Show main menu
    document.getElementById("mainMenu").classList.remove("hidden");
}

// TYPING EFFECT
const text = "Welcome to your special gift 💕";
let index = 0;

function startTyping() {
    const typingElement = document.getElementById("typingText");
    if (typingElement) {
        typingElement.innerHTML = "";
        index = 0;
        
        function type() {
            if (index < text.length) {
                typingElement.innerHTML += text.charAt(index);
                index++;
                setTimeout(type, 50);
            }
        }
        type();
    }
}

// FLOATING HEARTS
function startHearts() {
    setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "❤️";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = Math.random() * 20 + 10 + "px";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }, 300);
}

function fadeInMusic(audio) {
    audio.volume = 0;
    let vol = 0;

    const interval = setInterval(() => {
        if (vol < 1) {
            vol += 0.05;
            audio.volume = vol;
        } else {
            clearInterval(interval);
        }
    }, 200);
}

// PHOTO SLIDER NAVIGATION
let currentPhotoIndex = 0;
const totalPhotos = 21;

function nextPhoto() {
    currentPhotoIndex = (currentPhotoIndex + 1) % totalPhotos;
    updateSlider();
}

function prevPhoto() {
    currentPhotoIndex = (currentPhotoIndex - 1 + totalPhotos) % totalPhotos;
    updateSlider();
}

function updateSlider() {
    const slides = document.getElementById("photoSlides");
    slides.style.transform = `translateX(-${currentPhotoIndex * 100}%)`;
    document.getElementById("photoIndex").textContent = currentPhotoIndex + 1;
}

// LIGHTBOX MODAL
function openModal(src) {
    const modal = document.getElementById("photoModal");
    const modalImg = document.getElementById("modalImage");
    modalImg.src = src;
    modal.style.display = "block";
}

function closeModal() {
    document.getElementById("photoModal").style.display = "none";
}

// Close modal on ESC press
document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        closeModal();
    }
});

// Close modal when clicking outside image
window.onclick = function(event) {
    const modal = document.getElementById("photoModal");
    if (event.target === modal) {
        closeModal();
    }
}

// ========== ENHANCED LETTER FEATURES ==========

// ENVELOPE ANIMATION
function openLetter() {
    const envelope = document.getElementById("letterEnvelope");
    const letterContent = document.getElementById("letterContent");
    
    if (!envelope.classList.contains("opened")) {
        envelope.classList.add("opened");
        setTimeout(() => {
            envelope.classList.add("hidden");
            letterContent.classList.remove("hidden");
            
            // Initialize letter features
            updateDayCounter();
            setLetterDate();
            initScrollReveals();
            setupParallax();
        }, 600);
    }
}

// DAY COUNTER
function updateDayCounter() {
    const reconnectDate = new Date(2025, 10, 18); // Oct 18, 2025 - Update to your actual date
    const today = new Date();
    const daysElapsed = Math.floor((today - reconnectDate) / (1000 * 60 * 60 * 24));
    
    const dayCounter = document.getElementById("dayCounter");
    if (dayCounter) {
        dayCounter.textContent = daysElapsed;
        // Animate the number
        dayCounter.style.animation = "none";
        setTimeout(() => {
            dayCounter.style.animation = "gentle-bounce 0.6s ease";
        }, 10);
    }
}

// SET LETTER DATE
function setLetterDate() {
    const dateEl = document.getElementById("letterDate");
    if (dateEl) {
        const today = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        dateEl.textContent = "Written on " + today.toLocaleDateString('en-US', options);
    }
}

// SCROLL REVEAL ANIMATION
function initScrollReveals() {
    const reveals = document.querySelectorAll(".scroll-reveal");
    
    function reveal() {
        reveals.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                element.style.opacity = "1";
                element.style.transform = "translateY(0)";
            }
        });
    }
    
    window.addEventListener("scroll", reveal);
    reveal(); // Call once on init
}

// PARALLAX SCROLLING
function setupParallax() {
    window.addEventListener("scroll", () => {
        const scrollY = window.scrollY;
        const letterBody = document.getElementById("letterBodyScroll");
        
        if (letterBody) {
            letterBody.style.backgroundPosition = `0 ${scrollY * 0.5}px`;
        }
    });
}

// CLICKABLE WORDS - SPARKLE EFFECT
function triggerSparkle(element) {
    const rect = element.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    const sparkles = ['✨', '⭐', '💫', '🌟'];
    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement("div");
        sparkle.classList.add("sparkle");
        sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
        sparkle.style.left = x + "px";
        sparkle.style.top = y + "px";
        
        const angle = (i / 8) * Math.PI * 2;
        const distance = 80;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        sparkle.style.setProperty("--tx", tx + "px");
        sparkle.style.setProperty("--ty", ty + "px");
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 1000);
    }
}

// HEART BURST EFFECT
function triggerHeartBurst() {
    const hearts = ['❤️', '💕', '💖', '💝', '💗'];
    const x = window.innerWidth / 2;
    const y = window.innerHeight / 2;
    
    for (let i = 0; i < 12; i++) {
        const heart = document.createElement("div");
        heart.classList.add("heart-burst");
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = x + "px";
        heart.style.top = y + "px";
        
        const angle = (i / 12) * Math.PI * 2;
        const distance = 150;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        heart.style.setProperty("--tx", tx + "px");
        heart.style.setProperty("--ty", ty + "px");
        
        document.body.appendChild(heart);
        
        setTimeout(() => heart.remove(), 1500);
    }
    
    // Trigger confetti on heart burst
    createConfetti();
}

// CONFETTI EFFECT
function createConfetti() {
    const container = document.getElementById("confettiContainer");
    const colors = ['#a855f7', '#ec4899', '#f43f5e', '#fbbf24', '#8b5cf6'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement("div");
        confetti.classList.add("confetti");
        confetti.style.left = Math.random() * 100 + "%";
        confetti.style.top = "-10px";
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.setProperty("--drift", (Math.random() - 0.5) * 200 + "px");
        confetti.style.animation = `confetti-fall ${2 + Math.random() * 1}s linear forwards`;
        
        container.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
    }
}

// EXPANDABLE SECTIONS
function toggleExpand(button) {
    const content = button.nextElementSibling;
    
    if (content.classList.contains("expanded")) {
        content.classList.remove("expanded");
        button.classList.remove("expanded");
        button.innerHTML = button.innerHTML.replace("▲", "▼");
    } else {
        content.classList.add("expanded");
        button.classList.add("expanded");
        button.innerHTML = button.innerHTML.replace("▼", "▲");
    }
}

// JUMP TO PHOTO IN GALLERY
function jumpToPhoto(index, event) {
    event.preventDefault();
    currentPhotoIndex = index;
    updateSlider();
    
    // Switch to pictures section
    document.getElementById("letterSection").classList.add("hidden");
    document.getElementById("picturesSection").classList.remove("hidden");
    
    // Scroll to top
    window.scrollTo(0, 0);
}

