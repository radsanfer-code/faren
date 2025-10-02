// Sodium Reactivity Lab - Interactive Chemistry Simulation
// Data structures for different reactions

const reactions = {
    water: {
        name_fa: "آب",
        name_en: "Water",
        emoji: "💧",
        equation: "2Na + 2H₂O → 2NaOH + H₂ ↑",
        description_fa: "سدیم با آب واکنش شدیدی می‌دهد و گاز هیدروژن آزاد می‌کند. این واکنش بسیار گرماده است و می‌تواند منجر به آتش‌سوزی شود.",
        description_en: "Sodium reacts violently with water, releasing hydrogen gas. This is a highly exothermic reaction that can cause ignition.",
        observations: [
            "تولید گاز هیدروژن (حباب‌های شدید)",
            "افزایش دمای محلول",
            "شعله زرد رنگ",
            "ذوب شدن سدیم",
            "تولید هیدروکسید سدیم (قلیا)",
            "سدیم روی سطح آب شناور می‌ماند"
        ],
        intensity: 10,
        color: "#4299e1",
        effects: ["bubbles", "flames", "particles"],
        dangerLevel: "بسیار خطرناک"
    },
    oxygen: {
        name_fa: "اکسیژن",
        name_en: "Oxygen",
        emoji: "🌫️",
        equation: "4Na + O₂ → 2Na₂O",
        description_fa: "سدیم در هوا به سرعت اکسید می‌شود و لایه‌ای از اکسید سدیم روی سطح آن تشکیل می‌شود.",
        description_en: "Sodium oxidizes rapidly in air, forming a layer of sodium oxide on its surface.",
        observations: [
            "تغییر رنگ سطح سدیم",
            "تشکیل لایه خاکستری",
            "واکنش گرمازا",
            "در دمای بالا: اشتعال",
            "تولید دود سفید",
            "تشکیل پراکسید سدیم"
        ],
        intensity: 6,
        color: "#90cdf4",
        effects: ["particles"],
        dangerLevel: "خطرناک"
    },
    chlorine: {
        name_fa: "کلر",
        name_en: "Chlorine",
        emoji: "☁️",
        equation: "2Na + Cl₂ → 2NaCl",
        description_fa: "سدیم با گاز کلر واکنش بسیار شدیدی می‌دهد و نمک سفید (کلرید سدیم) تولید می‌کند.",
        description_en: "Sodium reacts very vigorously with chlorine gas, producing white salt (sodium chloride).",
        observations: [
            "واکنش انفجاری",
            "تولید نور شدید",
            "دود سفید غلیظ",
            "تولید حرارت زیاد",
            "تشکیل کریستال‌های سفید",
            "شعله‌های زرد-نارنجی"
        ],
        intensity: 9,
        color: "#48bb78",
        effects: ["flames", "particles"],
        dangerLevel: "بسیار خطرناک"
    },
    alcohol: {
        name_fa: "الکل",
        name_en: "Alcohol",
        emoji: "🍷",
        equation: "2Na + 2C₂H₅OH → 2C₂H₅ONa + H₂ ↑",
        description_fa: "سدیم با الکل (اتانول) واکنش می‌دهد و گاز هیدروژن آزاد می‌کند. این واکنش از آب ملایم‌تر است.",
        description_en: "Sodium reacts with alcohol (ethanol), releasing hydrogen gas. This reaction is milder than with water.",
        observations: [
            "تولید گاز هیدروژن",
            "حل شدن سدیم",
            "واکنش گرمازا ملایم",
            "تشکیل محلول شفاف",
            "شعله آبی رنگ (در صورت اشتعال)",
            "تولید اتوکسید سدیم"
        ],
        intensity: 5,
        color: "#9f7aea",
        effects: ["bubbles", "particles"],
        dangerLevel: "خطرناک"
    },
    acid: {
        name_fa: "اسید",
        name_en: "Acid",
        emoji: "⚗️",
        equation: "2Na + 2HCl → 2NaCl + H₂ ↑",
        description_fa: "واکنش سدیم با اسید بسیار خطرناک و انفجاری است. گاز هیدروژن و حرارت زیادی تولید می‌شود.",
        description_en: "The reaction of sodium with acid is extremely dangerous and explosive. Large amounts of hydrogen gas and heat are produced.",
        observations: [
            "واکنش فوری و شدید",
            "تولید حباب‌های زیاد",
            "افزایش شدید دما",
            "خطر انفجار",
            "تولید بخار",
            "شعله‌های شدید",
            "صدای جوشیدن"
        ],
        intensity: 10,
        color: "#f56565",
        effects: ["bubbles", "flames", "particles"],
        dangerLevel: "فوق‌العاده خطرناک"
    },
    ice: {
        name_fa: "یخ",
        name_en: "Ice",
        emoji: "🧊",
        equation: "2Na + 2H₂O(s) → 2NaOH + H₂ ↑",
        description_fa: "سدیم با یخ واکنش می‌دهد اما سرعت واکنش کمتر از آب مایع است. با ذوب شدن یخ، واکنش تند می‌شود.",
        description_en: "Sodium reacts with ice, but the reaction rate is slower than with liquid water. As the ice melts, the reaction accelerates.",
        observations: [
            "ذوب سریع یخ",
            "تولید گاز هیدروژن",
            "گرم شدن موضعی",
            "سرعت واکنش افزایشی",
            "شعله‌های کوتاه",
            "ایجاد دهانه در یخ"
        ],
        intensity: 7,
        color: "#63b3ed",
        effects: ["bubbles", "flames", "particles"],
        dangerLevel: "خطرناک"
    }
};

// State management
let selectedReactant = null;
let isReacting = false;

// DOM elements
const reactantButtons = document.querySelectorAll('.reactant-btn');
const sodiumAmountSlider = document.getElementById('sodium-amount');
const sodiumValueDisplay = document.getElementById('sodium-value');
const temperatureSlider = document.getElementById('temperature');
const tempValueDisplay = document.getElementById('temp-value');
const startButton = document.getElementById('start-reaction');
const resetButton = document.getElementById('reset');
const experimentArea = document.getElementById('experiment-area');
const sodiumElement = document.getElementById('sodium');
const reactantContainer = document.getElementById('reactant-container');
const infoContent = document.getElementById('info-content');
const logContent = document.getElementById('log-content');
const particlesContainer = document.getElementById('particles');
const flamesContainer = document.getElementById('flames');
const bubblesContainer = document.getElementById('bubbles');

// Event Listeners
reactantButtons.forEach(button => {
    button.addEventListener('click', () => selectReactant(button));
});

sodiumAmountSlider.addEventListener('input', (e) => {
    sodiumValueDisplay.textContent = e.target.value;
});

temperatureSlider.addEventListener('input', (e) => {
    tempValueDisplay.textContent = e.target.value;
});

startButton.addEventListener('click', startReaction);
resetButton.addEventListener('click', resetExperiment);

// Functions
function selectReactant(button) {
    if (isReacting) return;
    
    // Remove active class from all buttons
    reactantButtons.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to selected button
    button.classList.add('active');
    
    // Get reactant type
    const reactantType = button.dataset.reactant;
    selectedReactant = reactions[reactantType];
    
    // Update reactant display
    updateReactantDisplay();
    
    // Update info panel
    updateInfoPanel();
    
    // Add log entry
    addLogEntry(`ماده ${selectedReactant.name_fa} انتخاب شد`);
}

function updateReactantDisplay() {
    if (!selectedReactant) return;
    
    reactantContainer.innerHTML = `
        <div class="reactant" style="background: ${selectedReactant.color};">
            ${selectedReactant.emoji}
        </div>
    `;
}

function updateInfoPanel() {
    if (!selectedReactant) return;
    
    infoContent.innerHTML = `
        <h4>${selectedReactant.name_fa} (${selectedReactant.name_en})</h4>
        <div class="equation">${selectedReactant.equation}</div>
        <p><strong>توضیحات:</strong></p>
        <p>${selectedReactant.description_fa}</p>
        <p style="margin-top: 10px;"><em>${selectedReactant.description_en}</em></p>
        <p style="margin-top: 10px; color: #c53030;"><strong>سطح خطر:</strong> ${selectedReactant.dangerLevel}</p>
        <p style="margin-top: 10px;"><strong>شدت واکنش:</strong> ${selectedReactant.intensity}/10</p>
    `;
}

function startReaction() {
    if (!selectedReactant || isReacting) return;
    
    isReacting = true;
    startButton.disabled = true;
    
    addLogEntry(`⚠️ واکنش شروع شد...`);
    
    // Get parameters
    const sodiumAmount = parseInt(sodiumAmountSlider.value);
    const temperature = parseInt(temperatureSlider.value);
    
    // Calculate reaction intensity based on parameters
    const intensityMultiplier = (sodiumAmount / 5) * (temperature / 25);
    const finalIntensity = selectedReactant.intensity * intensityMultiplier;
    
    addLogEntry(`مقدار سدیم: ${sodiumAmount} گرم`);
    addLogEntry(`دمای محیط: ${temperature}°C`);
    
    // Animate reaction
    animateReaction(finalIntensity);
    
    // Show observations
    setTimeout(() => {
        showObservations();
    }, 1000);
    
    // Complete reaction
    setTimeout(() => {
        completeReaction();
    }, 5000);
}

function animateReaction(intensity) {
    // Add shake effect
    sodiumElement.classList.add('shake');
    
    setTimeout(() => {
        sodiumElement.classList.remove('shake');
        sodiumElement.classList.add('glow');
        
        // Create effects based on reaction type
        if (selectedReactant.effects.includes('flames')) {
            createFlames(intensity);
        }
        
        if (selectedReactant.effects.includes('bubbles')) {
            createBubbles(intensity);
        }
        
        if (selectedReactant.effects.includes('particles')) {
            createParticles(intensity);
        }
        
    }, 500);
}

function createFlames(intensity) {
    const flameCount = Math.floor(intensity * 3);
    
    for (let i = 0; i < flameCount; i++) {
        setTimeout(() => {
            const flame = document.createElement('div');
            flame.className = 'flame';
            flame.style.left = `${Math.random() * 80 + 10}%`;
            flame.style.top = `${Math.random() * 80 + 10}%`;
            flamesContainer.appendChild(flame);
            
            setTimeout(() => {
                flame.remove();
            }, 1000);
        }, i * 100);
    }
}

function createBubbles(intensity) {
    const bubbleCount = Math.floor(intensity * 5);
    
    for (let i = 0; i < bubbleCount; i++) {
        setTimeout(() => {
            const bubble = document.createElement('div');
            bubble.className = 'bubble';
            const size = Math.random() * 20 + 10;
            bubble.style.width = `${size}px`;
            bubble.style.height = `${size}px`;
            bubble.style.left = `${Math.random() * 80 + 10}%`;
            bubble.style.top = '80%';
            bubblesContainer.appendChild(bubble);
            
            setTimeout(() => {
                bubble.remove();
            }, 2000);
        }, i * 150);
    }
}

function createParticles(intensity) {
    const particleCount = Math.floor(intensity * 10);
    
    for (let i = 0; i < particleCount; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = '50%';
            particle.style.top = '50%';
            particle.style.background = selectedReactant.color;
            
            const angle = (Math.random() * 360) * Math.PI / 180;
            const distance = Math.random() * 200 + 100;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            
            particle.style.setProperty('--tx', `${tx}px`);
            particle.style.setProperty('--ty', `${ty}px`);
            
            particlesContainer.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 1000);
        }, i * 50);
    }
}

function showObservations() {
    addLogEntry(`🔬 مشاهدات آزمایش:`);
    
    selectedReactant.observations.forEach((observation, index) => {
        setTimeout(() => {
            addLogEntry(`• ${observation}`);
        }, index * 500);
    });
}

function completeReaction() {
    addLogEntry(`✅ واکنش به پایان رسید`);
    
    // Fade out sodium
    sodiumElement.classList.add('explode');
    
    setTimeout(() => {
        sodiumElement.classList.remove('glow', 'explode');
        isReacting = false;
        startButton.disabled = false;
    }, 1000);
}

function addLogEntry(message) {
    const entry = document.createElement('div');
    entry.className = 'log-entry';
    entry.textContent = `[${new Date().toLocaleTimeString('fa-IR')}] ${message}`;
    logContent.insertBefore(entry, logContent.firstChild);
    
    // Keep only last 20 entries
    while (logContent.children.length > 20) {
        logContent.removeChild(logContent.lastChild);
    }
}

function resetExperiment() {
    if (isReacting) return;
    
    // Reset UI
    selectedReactant = null;
    reactantButtons.forEach(btn => btn.classList.remove('active'));
    sodiumElement.classList.remove('shake', 'glow', 'explode');
    
    // Clear containers
    reactantContainer.innerHTML = '<div class="reactant-placeholder">انتخاب کنید یک ماده</div>';
    particlesContainer.innerHTML = '';
    flamesContainer.innerHTML = '';
    bubblesContainer.innerHTML = '';
    
    // Reset info
    infoContent.innerHTML = '<p>لطفاً یک ماده واکنش‌دهنده انتخاب کنید</p>';
    
    // Reset sliders
    sodiumAmountSlider.value = 5;
    sodiumValueDisplay.textContent = '5';
    temperatureSlider.value = 25;
    tempValueDisplay.textContent = '25';
    
    // Add log
    addLogEntry('🔄 آزمایش ریست شد');
}

// Initialize
addLogEntry('👋 به آزمایشگاه واکنش‌پذیری سدیم خوش آمدید!');
addLogEntry('⚗️ لطفاً یک ماده واکنش‌دهنده انتخاب کنید');
