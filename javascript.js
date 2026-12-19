const digitsBtn = document.querySelectorAll(".digit");
const display = document.querySelector("#display");
const operatorsBtn = document.querySelectorAll(".operator");
const equalBtn = document.querySelector("#equal");
const clearBtn = document.querySelector("#clear");
const backspaceBtn = document.querySelector("#backspace");
const decimalBtn = document.querySelector("#decimal");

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

//function to call the matching math function for the operator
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
    if (result !== "") {
        clearCalculation();
    }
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
    updateDecimalButton();
}

//function to store the operator pressed (from its data-op attribute),
//evaluating the previous pair first when chaining (e.g. 12 + 7 -)
function appendOperator(event) {
    if (operator && firstNumber && secondNumber) {
        calculate();
        firstNumber = String(result);
        secondNumber = "";
    }
    operator = event.target.dataset.op;
    result = "";
    updateDecimalButton();
}

//function to evaluate the current operation, handle divide by zero and round the result
function calculate() {
    if (!(operator && firstNumber && secondNumber)) {
        return;
    }
    result = operate(operator, Number(firstNumber), Number(secondNumber));
    if (result === undefined) {
        displayCalc("Not today:)");
        clearCalculation();
    } else {
        if (!Number.isInteger(result))
            result = Math.round(result * 100000) / 100000;
        displayCalc(result);
    }
}

//function to add a decimal point (only one per number, "0." if the number is empty)
function decimal() {
    if (result !== "") {
        clearCalculation();
    }
    if (!operator) {
        if (firstNumber.includes(".")) {
            return;
        }
        if (firstNumber === "") {
            firstNumber = "0.";
        } else {
            firstNumber += ".";
        }
        displayCalc(firstNumber);
    } else {
        if (secondNumber.includes(".")) {
            return;
        }
        if (secondNumber === "") {
            secondNumber = "0.";
        } else {
            secondNumber += ".";
        }
        displayCalc(secondNumber);
    }
}

//function to disable the decimal button when the current number already has a dot
function updateDecimalButton() {
    if (result !== "") decimalBtn.disabled = false;
    else if (!operator) {
        decimalBtn.disabled = firstNumber.includes(".");
    } else {
        decimalBtn.disabled = secondNumber.includes(".");
    }
}

//function to reset all calculation values to their starting state
function clearCalculation() {
    firstNumber = "";
    secondNumber = "";
    operator = "";
    result = "";
}

//add a click listener to each digit button
digitsBtn.forEach((button) => {
    button.addEventListener("click", appendDigit);
});

//add a click listener to each operator button
operatorsBtn.forEach((button) => {
    button.addEventListener("click", appendOperator);
});

//calculate and display the result when = is pressed
equalBtn.addEventListener("click", calculate);

//reset the calculator and show 0 when Clear is pressed
clearBtn.addEventListener("click", () => {
    clearCalculation();
    displayCalc(0);
});

//remove the last character of the current number when backspace is pressed
backspaceBtn.addEventListener("click", () => {
    if (result !== "") {
        return;
    }
    if (secondNumber) {
        secondNumber = secondNumber.slice(0, -1);
        displayCalc(secondNumber);
        if (secondNumber === "") displayCalc(0);
    } else if (operator) {
        operator = "";
        displayCalc(firstNumber);
    } else if (firstNumber) {
        firstNumber = firstNumber.slice(0, -1);
        displayCalc(firstNumber);
        if (firstNumber === "") displayCalc(0);
    }
});

//add a decimal point when . is pressed
decimalBtn.addEventListener("click", decimal);

//handle keyboard input by clicking the matching button
document.addEventListener("keydown", (event) => {
    const key = event.key;

    if ("0123456789".includes(key)) {
        const digitBtn = [...digitsBtn].find(
            (button) => button.textContent === key,
        );
        digitBtn.click();
    } else if (["+", "-", "*", "/"].includes(key)) {
        event.preventDefault();
        const operatorBtn = [...operatorsBtn].find(
            (button) => button.dataset.op === key,
        );
        operatorBtn.click();
    } else if (key === ".") {
        decimalBtn.click();
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        equalBtn.click();
    } else if (key === "Backspace") {
        backspaceBtn.click();
    } else if (key === "Escape") {
        clearBtn.click();
    }
});
