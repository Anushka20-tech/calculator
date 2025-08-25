document.addEventListener('DOMContentLoaded', function() {
    const display = document.getElementById('display');
    let currentInput = '0';
    let previousInput = '';
    let operation = null;
    let shouldResetScreen = false;
    
    // Update the display
    function updateDisplay() {
        display.textContent = currentInput;
    }
    
    // Reset the calculator
    function resetCalculator() {
        currentInput = '0';
        previousInput = '';
        operation = null;
        shouldResetScreen = false;
        updateDisplay();
    }
    
    // Delete the last character
    function deleteLast() {
        if (currentInput.length === 1) {
            currentInput = '0';
        } else {
            currentInput = currentInput.slice(0, -1);
        }
        updateDisplay();
    }
    
    // Append number to current input
    function appendNumber(number) {
        if (currentInput === '0' || shouldResetScreen) {
            currentInput = number;
            shouldResetScreen = false;
        } else {
            currentInput += number;
        }
        updateDisplay();
    }
    
    // Choose operation
    function chooseOperation(op) {
        if (currentInput === '0') return;
        
        if (previousInput !== '') {
            compute();
        }
        
        operation = op;
        previousInput = currentInput;
        shouldResetScreen = true;
    }
    
    // Compute the result
    function compute() {
        let computation;
        const prev = parseFloat(previousInput);
        const current = parseFloat(currentInput);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    computation = 'Error';
                } else {
                    computation = prev / current;
                }
                break;
            case '%':
                computation = prev % current;
                break;
            default:
                return;
        }
        
        currentInput = computation.toString();
        operation = null;
        previousInput = '';
        shouldResetScreen = true;
        updateDisplay();
    }
    
    // Add decimal point
    function addDecimal() {
        if (shouldResetScreen) {
            currentInput = '0.';
            shouldResetScreen = false;
            return;
        }
        
        if (!currentInput.includes('.')) {
            currentInput += '.';
        }
        updateDisplay();
    }
    
    // Handle button clicks
    document.querySelector('.buttons').addEventListener('click', function(event) {
        if (!event.target.matches('button')) return;
        
        const value = event.target.getAttribute('data-value');
        
        switch (value) {
            case 'C':
                resetCalculator();
                break;
            case 'DEL':
                deleteLast();
                break;
            case '.':
                addDecimal();
                break;
            case '=':
                compute();
                break;
            case '+':
            case '-':
            case '×':
            case '÷':
            case '%':
                chooseOperation(value);
                break;
            default:
                appendNumber(value);
        }
    });
});