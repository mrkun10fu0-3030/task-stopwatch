let currentInput = "0";
let previousInput = "";
let operator = null;
let shouldResetScreen = false;

function updateDisplay() {
    const display = document.getElementById("display");

    if (operator !== null) {
        if (shouldResetScreen) {
            display.textContent = previousInput + "" + operator;

        } else {
        display.textContent = previousInput + "" + operator + "" + currentInput;
        }
    } else {
        display.textContent = currentInput;
    }
    
}
function inputNumber(num) {
    
    if (num === "00" && currentInput === "0") return;
    
    if(shouldResetScreen) {
        currentInput = "";
        shouldResetScreen = false;
    }

    if (currentInput === "0" && num !== ".") {
        currentInput = num;
    }else {
        currentInput += num;
    }
    updateDisplay();
}
function clearAll() {
    currentInput = "0";
    previousInput = "";
    operator = null;
    shouldResetScreen = false;
    updateDisplay();
}
function inputOperator(op) {
    
    if (operator !== null && shouldResetScreen) {
        operator = op;
        updateDisplay();
        return;
    }
    previousInput = currentInput;
    operator = op;
    shouldResetScreen = true;
    updateDisplay();
}
function calculate() {
    if (operator === null) return;
    const prev = parseFloat(previousInput);
    const curr = parseFloat(currentInput);
    let result;

    if (operator === "+") {
        result = prev + curr;
    } else if (operator === "-") {
        result = prev - curr;
    } else if (operator === "*") {
        result = prev * curr;
    }else if (operator === "/") {
        result = prev / curr;
    
        if (curr === 0) {
            currentInput = "Error";
            updateDisplay();
            operator = null
            return;
        }
        result = prev / curr
    }

    currentInput = String(result)
    operator = null;
    shouldResetScreen = true;
    updateDisplay();
}