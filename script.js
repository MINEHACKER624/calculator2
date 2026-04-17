let magicNumber = null;
let currentExpression = '';

// DOM Elements
const homepage = document.getElementById('homepage');
const calculator = document.getElementById('calculator');
const magicNumberInput = document.getElementById('magicNumber');
const setMagicBtn = document.getElementById('setMagicBtn');
const goToCalculatorBtn = document.getElementById('goToCalculator');
const backToHomeBtn = document.getElementById('backToHome');
const display = document.getElementById('display');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    homepage.classList.add('active');
    
    // Event Listeners
    setMagicBtn.addEventListener('click', setMagicNumber);
    goToCalculatorBtn.addEventListener('click', showCalculator);
    backToHomeBtn.addEventListener('click', showHomepage);
    magicNumberInput.addEventListener('input', validateInput);
    magicNumberInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            setMagicNumber();
        }
    });
});

function validateInput() {
    const value = magicNumberInput.value.trim();
    setMagicBtn.disabled = value === '';
}

function setMagicNumber() {
    const value = parseFloat(magicNumberInput.value.trim());
    
    if (isNaN(value)) {
        showMessage('Please enter a valid number');
        return;
    }
    
    magicNumber = value;
    showMessage(`Magic number set to ${magicNumber}!`);
    goToCalculatorBtn.disabled = false;
    
    // Add a subtle animation
    magicNumberInput.style.borderColor = '#4cd964';
    setTimeout(() => {
        magicNumberInput.style.borderColor = '#e0e0e0';
    }, 1000);
}

function showCalculator() {
    if (!magicNumber) {
        showMessage('Please set a magic number first!');
        return;
    }
    
    homepage.classList.remove('active');
    setTimeout(() => {
        calculator.classList.add('active');
        clearDisplay();
    }, 100);
}

function showHomepage() {
    calculator.classList.remove('active');
    setTimeout(() => {
        homepage.classList.add('active');
    }, 100);
}

function appendToDisplay(value) {
    if (display.value === '0' && value !== '.') {
        currentExpression = value;
    } else {
        currentExpression += value;
    }
    display.value = currentExpression;
}

function clearDisplay() {
    currentExpression = '';
    display.value = '0';
}

function deleteLast() {
    if (currentExpression.length > 0) {
        currentExpression = currentExpression.slice(0, -1);
        display.value = currentExpression || '0';
    }
}

function calculate() {
    if (!magicNumber) {
        showMessage('No magic number set!');
        return;
    }
    
    if (currentExpression === '') {
        return;
    }
    
    // Directly show the magic number
    display.value = magicNumber.toString();
    
    // Add a subtle magic effect
    display.style.animation = 'magicPulse 0.6s ease';
    setTimeout(() => {
        display.style.animation = '';
    }, 600);
    
    currentExpression = '';
}

function showMessage(message) {
    // Create a toast notification
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 2000);
}

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes magicPulse {
        0% { transform: scale(1); }
        50% { 
            transform: scale(1.1); 
            background: #000;
            color: white;
        }
        100% { transform: scale(1); }
    }
    
    @keyframes slideIn {
        from { 
            opacity: 0; 
            transform: translate(-50%, -20px);
        }
        to { 
            opacity: 1; 
            transform: translate(-50%, 0);
        }
    }
    
    @keyframes slideOut {
        from { 
            opacity: 1; 
            transform: translate(-50%, 0);
        }
        to { 
            opacity: 0; 
            transform: translate(-50%, -20px);
        }
    }
    
    .toast {
        animation: slideIn 0.3s ease;
    }
`;
document.head.appendChild(style);
