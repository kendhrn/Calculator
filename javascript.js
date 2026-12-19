const digitsBtn = document.querySelectorAll(".digit");
const display = document.querySelector("#display");
const operatorsBtn = document.querySelectorAll(".operator");
const equalBtn = document.querySelector("#equal");

let firstNumber = "";
let operator = "";
let secondNumber = "";
let result = "";

//function to perform addition
function add(a, b) {
    return a + b;
}
//function to perform subtraction
function subtract(a, b) {
    return a - b;
}
//function to perform multiplication
function multiply(a, b) {
    return a * b;
}
//function to perform division
function divide(a, b) {
    if (b === 0) return undefined;
    return a / b;
}

function operate(op, a, b) {
    switch (op) {
        case "+":
            return add(a, b);
            break;
        case "-":
            return subtract(a, b);
            break;
        case "*":
            return multiply(a, b);
            break;
        case "/":
            return divide(a, b);
            break;
    }
}

//function to append digit pressed
function appendDigit(event) {
    if (!operator) {
        firstNumber += event.target.textContent;
        displayCalc(firstNumber);
    } else {
        secondNumber += event.target.textContent;
        displayCalc(secondNumber);
    }
}
//function to display digits and calculation results
function displayCalc(value) {
    display.textContent = value;
}

function appendOperator(event) {
    operator = event.target.dataset.op;
}

//loop over the content inside nodeList
digitsBtn.forEach((button) => {
    button.addEventListener("click", appendDigit);
});

operatorsBtn.forEach((button) => {
    button.addEventListener("click", appendOperator);
});

equalBtn.addEventListener("click", () => {
    result = operate(operator, Number(firstNumber), Number(secondNumber));
    displayCalc(result);
});
