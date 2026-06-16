let display = document.getElementById('display');
let currentInput = '';

function toRadians(degrees) {
    return degrees * (Math.PI / 180);
}

function toDegrees(radians) {
    return radians * (180 / Math.PI);
}

function sinDeg(degrees) {
    return Math.sin(toRadians(degrees));
}

function cosDeg(degrees) {
    return Math.cos(toRadians(degrees));
}

function tanDeg(degrees) {
    return Math.tan(toRadians(degrees));
}

function asinDeg(value) {
    return toDegrees(Math.asin(value));
}

function acosDeg(value) {
    return toDegrees(Math.acos(value));
}

function atanDeg(value) {
    return toDegrees(Math.atan(value));
}

// Mode switching
document.getElementById('basicBtn').addEventListener('click', switchToBasic);
document.getElementById('scientificBtn').addEventListener('click', switchToScientific);

function switchToBasic() {
    document.getElementById('basicCalc').classList.add('active');
    document.getElementById('scientificCalc').classList.remove('active');
    document.getElementById('basicBtn').classList.add('active');
    document.getElementById('scientificBtn').classList.remove('active');
}

function switchToScientific() {
    document.getElementById('basicCalc').classList.remove('active');
    document.getElementById('scientificCalc').classList.add('active');
    document.getElementById('basicBtn').classList.remove('active');
    document.getElementById('scientificBtn').classList.add('active');
}

// Display update
function updateDisplay() {
    display.value = currentInput || '0';
}

// Append number to display
function appendNumber(num) {
    // Prevent multiple decimals in one number
    if (num === '.') {
        const lastNumber = currentInput.split(/[+\-*/()]/).pop();
        if (lastNumber.includes('.')) return;
    }
    
    // Prevent multiple leading zeros
    if (currentInput === '0' && num !== '.') {
        currentInput = num;
    } else {
        currentInput += num;
    }
    updateDisplay();
}

// Append operator
function appendOperator(op) {
    if (currentInput === '') return;
    
    // Prevent multiple operators in a row
    const lastChar = currentInput[currentInput.length - 1];
    if (['+', '-', '*', '/', '%'].includes(lastChar)) {
        currentInput = currentInput.slice(0, -1) + op;
    } else {
        currentInput += op;
    }
    updateDisplay();
}

// Append function (for trigonometric and other functions)
function appendFunction(func) {
    currentInput += func;
    updateDisplay();
}

function appendParenthesis() {
    const openParens = (currentInput.match(/\(/g) || []).length;
    const closeParens = (currentInput.match(/\)/g) || []).length;
    const lastChar = currentInput[currentInput.length - 1];

    if (
        currentInput === '' ||
        ['+', '-', '*', '/', '%', '('].includes(lastChar) ||
        openParens === closeParens
    ) {
        currentInput += '(';
    } else {
        currentInput += ')';
    }

    updateDisplay();
}

// Append power (x²)
function appendPower() {
    if (currentInput === '') return;
    currentInput += '**2';
    updateDisplay();
}

// Toggle sign (+/-)
function toggleSign() {
    if (currentInput === '') return;
    
    // Get the last number in the expression
    const lastNumber = currentInput.split(/[+\-*/()]/).pop();
    if (lastNumber) {
        if (lastNumber[0] === '-') {
            currentInput = currentInput.slice(0, -lastNumber.length) + lastNumber.slice(1);
        } else {
            currentInput = currentInput.slice(0, -lastNumber.length) + '-' + lastNumber;
        }
    }
    updateDisplay();
}

// Delete last character
function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
}

// Clear display
function clearDisplay() {
    currentInput = '';
    updateDisplay();
}

// Calculate the expression
function calculate() {
    if (currentInput === '') return;
    
    try {
        // Replace mathematical functions for JavaScript evaluation
        let expression = currentInput;
        
        // Trig buttons use degrees, which matches most handheld calculators.
        expression = expression.replace(/\bsin\(/g, 'sinDeg(');
        expression = expression.replace(/\bcos\(/g, 'cosDeg(');
        expression = expression.replace(/\btan\(/g, 'tanDeg(');
        expression = expression.replace(/\basin\(/g, 'asinDeg(');
        expression = expression.replace(/\bacos\(/g, 'acosDeg(');
        expression = expression.replace(/\batan\(/g, 'atanDeg(');
        
        // Replace other functions
        expression = expression.replace(/sqrt\(/g, 'Math.sqrt(');
        expression = expression.replace(/log\(/g, 'Math.log10(');
        expression = expression.replace(/ln\(/g, 'Math.log(');
        expression = expression.replace(/\*\*/g, '**');
        
        // Handle 1/x format
        expression = expression.replace(/1\/\(/g, '1/(');
        
        // Auto-complete missing closing parentheses
        let openParens = (expression.match(/\(/g) || []).length;
        let closeParens = (expression.match(/\)/g) || []).length;
        let missingParens = openParens - closeParens;
        for (let i = 0; i < missingParens; i++) {
            expression += ')';
        }
        
        // Evaluate the expression
        let result = eval(expression);
        
        // Handle special cases
        if (!isFinite(result)) {
            currentInput = 'Error';
        } else {
            // Round to avoid floating point errors
            result = Math.round(result * 100000000) / 100000000;
            currentInput = result.toString();
        }
    } catch (error) {
        currentInput = 'Error';
    }
    
    updateDisplay();
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    // Number keys
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    }
    // Decimal point
    else if (key === '.') {
        appendNumber('.');
    }
    // Operators
    else if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendOperator(key);
    }
    // Modulo
    else if (key === '%') {
        appendOperator('%');
    }
    // Enter or = for calculate
    else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    }
    // Backspace for delete
    else if (key === 'Backspace') {
        event.preventDefault();
        deleteLast();
    }
    // Escape for clear
    else if (key === 'Escape') {
        clearDisplay();
    }
});

// Initialize display
updateDisplay();
