// ====================================
// WAKE UP - JavaScript Interactions
// ====================================

// Matrix Rain Effect
function createMatrixRain() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const container = document.getElementById('matrixRain');
    
    if (!container) return;
    
    container.appendChild(canvas);
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = [];
    
    for (let i = 0; i < columns; i++) {
        drops[i] = Math.random() * -100;
    }
    
    const chars = 'RUN早く逃げろよFuyez vite快逃Убегай быстроLauf schnell weg';
    
    function draw() {
        ctx.fillStyle = 'rgba(13, 2, 8, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#00ff41';
        ctx.font = fontSize + 'px monospace';
        
        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    
    setInterval(draw, 33);
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Typing Effect
function typeWriter(element, text, speed = 50) {
    let i = 0;
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Red Pill / Blue Pill Choice
function sleepChoice() {
    const result = document.getElementById('choiceResult');
    result.style.color = '#0066ff';
    result.textContent = 'You chose comfort. The algorithm continues to control you.';
    
    setTimeout(() => {
        result.textContent = 'But you can always change your mind...';
    }, 3000);
}

function wakeChoice() {
    const result = document.getElementById('choiceResult');
    result.style.color = '#ff0000';
    result.textContent = 'Welcome to the real world. Explore the pages above to see the truth.';
    
    setTimeout(() => {
        result.textContent = 'The journey begins now.';
    }, 3000);
}

// Scroll Tracking (for addiction page)
function trackScrollTime() {
    const startTime = Date.now();
    let scrollCount = 0;
    
    window.addEventListener('scroll', () => {
        scrollCount++;
        const timeSpent = Math.floor((Date.now() - startTime) / 1000);
        const tracker = document.getElementById('scrollTracker');
        
        if (tracker) {
            tracker.innerHTML = `
                <p>Time on page: ${timeSpent} seconds</p>
                <p>Scroll events: ${scrollCount}</p>
                <p class="warning">The algorithm is watching your every move.</p>
            `;
        }
    });
}

// Feed Duplication Demo
function createDuplicateFeed() {
    const feedContainer = document.getElementById('duplicateFeed');
    if (!feedContainer) return;
    
    const contentTemplates = [
        "10 Things You Won't Believe About...",
        "This One Trick Will Change Your Life...",
        "You're Doing It Wrong: The Right Way to...",
        "Why Everyone Is Talking About...",
        "The Secret They Don't Want You to Know..."
    ];
    
    for (let i = 0; i < 10; i++) {
        const item = document.createElement('div');
        item.className = 'feed-item';
        const template = contentTemplates[i % contentTemplates.length];
        item.innerHTML = `
            <h3>${template}</h3>
            <p>This content has been specifically curated for you based on your browsing history, 
            click patterns, and what the algorithm determined will keep you engaged the longest.</p>
            <small>Engagement Score: ${Math.floor(Math.random() * 100)}% | Addiction Index: HIGH</small>
        `;
        feedContainer.appendChild(item);
    }
}

// Echo Chamber Visualization
function visualizeEchoChamber() {
    const container = document.getElementById('echoVisual');
    if (!container) return;
    
    const opinions = [
        "Everyone agrees with this",
        "This is what you want to hear",
        "Confirming your beliefs",
        "No dissenting voices",
        "Echo... echo... echo..."
    ];
    
    opinions.forEach((opinion, index) => {
        const bubble = document.createElement('div');
        bubble.className = 'echo-bubble';
        bubble.textContent = opinion;
        bubble.style.animationDelay = `${index * 0.5}s`;
        container.appendChild(bubble);
    });
}

// Break Free - Random Content Generator
function generateAlternativeContent() {
    const button = document.getElementById('generateBtn');
    const output = document.getElementById('alternativeOutput');
    
    if (!button || !output) return;
    
    button.addEventListener('click', () => {
        const alternatives = [
            "Read a physical book from a library",
            "Have a conversation with someone who disagrees with you",
            "Visit a website you've never been to before",
            "Turn off your phone for 1 hour",
            "Write your thoughts on paper, not digitally",
            "Explore a topic outside your comfort zone",
            "Question something you've always believed",
            "Seek out opposing viewpoints intentionally"
        ];
        
        const random = alternatives[Math.floor(Math.random() * alternatives.length)];
        output.textContent = `> ${random}`;
        output.style.animation = 'none';
        setTimeout(() => {
            output.style.animation = 'fadeIn 0.5s ease-in';
        }, 10);
    });
}

// Toggle Mobile Navigation Menu
function toggleMobileMenu() {
    const hamburger = document.querySelector('.hamburger-menu');
    const navContainer = document.querySelector('.nav-container');
    
    if (hamburger && navContainer) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('open');
            navContainer.classList.toggle('open');
            hamburger.setAttribute('aria-expanded', String(navContainer.classList.contains('open')));
        });
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Matrix rain on all pages
    createMatrixRain();
    
    // Toggle mobile menu
    toggleMobileMenu();
    
    // Home page typing effect
    const typingElement = document.getElementById('typingText');
    if (typingElement) {
        setTimeout(() => {
            typeWriter(typingElement, 'You are trapped in the algorithm...');
        }, 1000);
    }
    
    // Feed page duplicates
    createDuplicateFeed();
    
    // Echo chamber visualization
    visualizeEchoChamber();
    
    // Scroll tracking for addiction page
    if (document.body.classList.contains('addiction-page')) {
        trackScrollTime();
    }
    
    // Alternative content generator
    generateAlternativeContent();
});

// Expose functions globally for onclick handlers
window.sleepChoice = sleepChoice;
window.wakeChoice = wakeChoice;

// Artist mode: fictional ranking, no data leaves the browser.
document.addEventListener('DOMContentLoaded', () => {
 const slider = document.getElementById('conform');
 if (!slider) return;
 const update = () => {
  const n = Number(slider.value), v = 1 - n/100;
  document.getElementById('level').textContent = n;
  document.getElementById('reach').textContent = Math.round(15 + n*.8);
  document.getElementById('variation').textContent = 100-n;
  document.querySelectorAll('#artwork i').forEach((shape,i) => {
   shape.style.transform = `rotate(${(i-2)*24*v}deg) translateY(${(i%2?35:-25)*v}px) scaleY(${1+(i-2)*.16*v})`;
   shape.style.background = `hsl(${120+(i-2)*65*v},85%,50%)`;
   shape.style.borderRadius = `${(i%3)*30*v}%`;
  });
  document.getElementById('art-message').textContent = n>65 ? 'The feed rewards the familiar. Your work is becoming uniform.' : 'Your work retains variation, but the fictional feed offers less visibility.';
  document.getElementById('refusal').textContent = '';
 };
 slider.addEventListener('input',update);
 document.getElementById('refuse').addEventListener('click',()=>{slider.value=0;update();document.getElementById('reach').textContent='Not ranked';document.getElementById('refusal').textContent='You chose an independent space. Artistic value is not a score.';});
 update();
});
