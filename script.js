// Array of confetti colors
const confettiColors = ['#ff4fd8', '#7f00ff', '#00ff88', '#ffaa00', '#00ccff', '#ff0066'];

// DOM Elements
const surpriseBtn = document.getElementById('surpriseBtn');
const musicBtn = document.getElementById('musicBtn');
const moreConfettiBtn = document.getElementById('moreConfettiBtn');
const blowCandleBtn = document.getElementById('blowCandleBtn');
const birthdayMusic = document.getElementById('birthdayMusic');
const cake = document.querySelector('.cake');

// State variables
let musicPlaying = false;
let candleLit = true;

// Create candle flame element
function createCandleFlame() {
    const flame = document.createElement('div');
    flame.className = 'candle-flame';
    cake.appendChild(flame);
    return flame;
}

// Initialize candle flame
const candleFlame = createCandleFlame();
candleFlame.style.display = 'block';

// Function to create confetti
function createConfetti(count = 50) {
    for (let i = 0; i < count; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        // Set random position
        confetti.style.left = Math.random() * 100 + 'vw';
        
        // Set random color
        const randomColor = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        confetti.style.backgroundColor = randomColor;
        
        // Random size between 5px and 15px
        const size = Math.random() * 10 + 5;
        confetti.style.width = size + 'px';
        confetti.style.height = size + 'px';
        
        // Random animation delay
        confetti.style.animationDelay = Math.random() * 5 + 's';
        
        // Random shape (circle or square)
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        
        // Random rotation direction
        confetti.style.animation = `fall ${Math.random() * 3 + 3}s linear ${Math.random() * 2}s infinite`;
        
        document.body.appendChild(confetti);
        
        // Remove confetti after animation completes
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.remove();
            }
        }, 6000);
    }
}

// Function to create balloons
function createBalloons(count = 5) {
    for (let i = 0; i < count; i++) {
        const balloon = document.createElement('div');
        balloon.classList.add('balloon');
        balloon.innerHTML = '🎈';
        
        // Random position
        balloon.style.left = Math.random() * 100 + '%';
        
        // Random animation duration
        const duration = Math.random() * 10 + 8;
        balloon.style.animationDuration = duration + 's';
        
        // Random size
        balloon.style.fontSize = (Math.random() * 40 + 40) + 'px';
        
        // Random color
        balloon.style.color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        
        // Random emoji variation
        const balloonTypes = ['🎈', '🎈', '🎈', '🟢', '🔴', '🔵', '🟡'];
        balloon.innerHTML = balloonTypes[Math.floor(Math.random() * balloonTypes.length)];
        
        document.body.appendChild(balloon);
        
        // Remove balloon after animation
        setTimeout(() => {
            if (balloon.parentNode) {
                balloon.remove();
            }
        }, duration * 1000);
    }
}

// Celebration function
function celebrate() {
    createConfetti(100);
    createBalloons(10);
    
    // Add pulse effect to button
    surpriseBtn.classList.add('pulse');
    setTimeout(() => {
        surpriseBtn.classList.remove('pulse');
    }, 2000);
    
    // Play celebration sound if music is not playing
    if (!musicPlaying) {
        birthdayMusic.currentTime = 0;
        birthdayMusic.play().catch(e => console.log("Audio play error:", e));
    }
    
    // Show celebration message
    const messages = [
        "🎉 ပျော်ရွှင်စရာမွေးနေ့လေးဖြစ်ပါစေ 🎉",
        "✨ အိပ်မက်တွေကို ‌အကောင်အထည်ဖော်နိုင်ပါစေ ✨",
        "🌟 ပျော်ရွှင်အေးချမ်းပါစေ 🌟",
        "💖 ကောင်းသောမွေးနေ့လေးပါ အကောင်းဆုံးသောသူလေးရေ 💖",
        "🎂 နောက်နှစ်ပေါင်းများစွာတိုင် အေးချမ်းပျော်ရွှင်ပါစေ 🎂"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    alert(randomMessage);
}

// Toggle music function
function toggleMusic() {
    if (musicPlaying) {
        birthdayMusic.pause();
        musicBtn.innerHTML = "🎵 Play Music";
        musicBtn.style.background = "linear-gradient(45deg, #00ccff, #7f00ff)";
    } else {
        birthdayMusic.play().catch(e => {
            console.log("Audio play error:", e);
            alert("Please interact with the page first to play audio, or check browser permissions.");
        });
        musicBtn.innerHTML = "⏸️ Pause Music";
        musicBtn.style.background = "linear-gradient(45deg, #ff4fd8, #ffaa00)";
    }
    musicPlaying = !musicPlaying;
}

// Blow candle function
function blowCandle() {
    if (candleLit) {
        // Hide flame
        candleFlame.style.display = 'none';
        
        // Change cake emoji to show blown candle
        cake.innerHTML = '🎂';
        
        // Add flame back to cake
        cake.appendChild(candleFlame);
        
        // Create smoke effect
        createSmokeEffect();
        
        // Show message
        setTimeout(() => {
            alert("🎉 Make a wish! It will come true! 🎉");
        }, 500);
        
        candleLit = false;
        
        // Reset candle after 5 seconds
        setTimeout(() => {
            candleFlame.style.display = 'block';
            candleLit = true;
        }, 5000);
    } else {
        alert("The candle is already blown out! Wait a moment for it to relight.");
    }
}

// Create smoke effect when blowing candle
function createSmokeEffect() {
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const smoke = document.createElement('div');
            smoke.style.position = 'absolute';
            smoke.style.width = '15px';
            smoke.style.height = '15px';
            smoke.style.background = 'radial-gradient(circle, #888, #ccc, transparent)';
            smoke.style.borderRadius = '50%';
            smoke.style.top = '50%';
            smoke.style.left = '50%';
            smoke.style.opacity = '0.8';
            smoke.style.zIndex = '5';
            smoke.style.pointerEvents = 'none';
            
            document.querySelector('.card').appendChild(smoke);
            
            // Animate smoke
            const keyframes = [
                { 
                    transform: 'translate(-50%, -50%) scale(1)', 
                    opacity: 0.8 
                },
                { 
                    transform: `translate(${Math.random() * 60 - 30}px, ${-50 + Math.random() * 20 - 10}px) scale(0)`, 
                    opacity: 0 
                }
            ];
            
            const animation = smoke.animate(keyframes, {
                duration: 1000 + Math.random() * 500,
                easing: 'ease-out'
            });
            
            // Remove smoke after animation
            animation.onfinish = () => {
                if (smoke.parentNode) {
                    smoke.remove();
                }
            };
        }, i * 100);
    }
}

// Cake click event
cake.addEventListener('click', function() {
    createConfetti(30);
    
    // Bounce effect
    cake.style.animation = 'none';
    setTimeout(() => {
        cake.style.animation = 'bounce 2s infinite';
    }, 10);
    
    // Show random message
    const cakeMessages = [
        "Yummy cake! 🍰",
        "Make a wish! ✨",
        "Sweet birthday! 🎂",
        "Delicious! 😋",
        "Time for cake! 🕐"
    ];
    
    const randomCakeMessage = cakeMessages[Math.floor(Math.random() * cakeMessages.length)];
    
    // Create temporary message
    const message = document.createElement('div');
    message.textContent = randomCakeMessage;
    message.style.position = 'absolute';
    message.style.color = '#ff4fd8';
    message.style.fontWeight = 'bold';
    message.style.fontSize = '1.2em';
    message.style.textShadow = '0 0 5px white';
    message.style.zIndex = '100';
    message.style.pointerEvents = 'none';
    message.style.top = '50%';
    message.style.left = '50%';
    message.style.transform = 'translate(-50%, -100px)';
    
    cake.parentElement.appendChild(message);
    
    // Animate message
    const messageAnimation = message.animate([
        { transform: 'translate(-50%, -100px)', opacity: 1 },
        { transform: 'translate(-50%, -150px)', opacity: 0 }
    ], {
        duration: 1500,
        easing: 'ease-out'
    });
    
    // Remove message after animation
    messageAnimation.onfinish = () => {
        if (message.parentNode) {
            message.remove();
        }
    };
});

// Event Listeners
surpriseBtn.addEventListener('click', celebrate);
musicBtn.addEventListener('click', toggleMusic);
moreConfettiBtn.addEventListener('click', () => createConfetti(100));
blowCandleBtn.addEventListener('click', blowCandle);

// Initialize with some effects when page loads
window.addEventListener('load', function() {
    // Create initial confetti
    setTimeout(() => createConfetti(30), 500);
    
    // Create initial balloons
    setTimeout(() => createBalloons(3), 1000);
    
    // Add welcome message
    setTimeout(() => {
        console.log("🎉 Happy Birthday Website Loaded! 🎉");
    }, 1500);
    
    // Set music volume
    birthdayMusic.volume = 0.5;
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Spacebar for confetti
    if (event.code === 'Space') {
        event.preventDefault();
        createConfetti(50);
    }
    
    // 'M' key to toggle music
    if (event.code === 'KeyM') {
        event.preventDefault();
        toggleMusic();
    }
    
    // 'C' key to blow candle
    if (event.code === 'KeyC') {
        event.preventDefault();
        blowCandle();
    }
    
    // 'B' key for balloons
    if (event.code === 'KeyB') {
        event.preventDefault();
        createBalloons(5);
    }
});

// Touch device support
let touchStartY;
cake.addEventListener('touchstart', function(e) {
    touchStartY = e.touches[0].clientY;
});

cake.addEventListener('touchend', function(e) {
    if (touchStartY - e.changedTouches[0].clientY > 50) {
        // Swipe up - blow candle
        blowCandle();
    }
});

// Prevent context menu on buttons
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('contextmenu', function(e) {
        e.preventDefault();
    });
});