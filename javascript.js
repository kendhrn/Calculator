let firstNumber;
let operator;
let secondNumber;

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

