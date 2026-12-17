# Calculator

A browser calculator built with plain HTML, CSS and JavaScript. It handles the four basic operations, chains calculations one pair at a time, and covers the usual edge cases, like a premature `=` or dividing by zero.

## Features

- Addition, subtraction, multiplication and division
- Digit buttons that update a live display
- An `=` button that evaluates the current operation
- A **Clear** button that resets all stored state
- Chained operations: one pair of numbers is evaluated at a time
- Long decimal results are rounded so they don't overflow the display
- A snarky error message on division by zero instead of a crash
- Decimal input with a `.` button. Only one decimal point is allowed per number, and the button is disabled when the display already has one.
- **Backspace** button to undo the last input
- Keyboard support

## How it works

### Core functions

| Function | Description |
| --- | --- |
| `add(a, b)` | Returns `a + b` |
| `subtract(a, b)` | Returns `a - b` |
| `multiply(a, b)` | Returns `a * b` |
| `divide(a, b)` | Returns `a / b` and handles `b === 0` |
| `operate(operator, a, b)` | Calls the matching function above |

### State

An operation is made of three parts, each kept in its own variable:

- `firstNumber`
- `operator`
- `secondNumber`

When a digit button is clicked, it updates the current number variable, and the display updates to show that number. When the user presses `=`, or a second operator, `operate()` runs and the result is shown.

## Expected behaviour

### Chaining operations

The calculator evaluates **only one pair of numbers at a time**. For example, `12 + 7 - 1 =`:

1. Enter `12`
2. Enter `+`
3. Enter `7`
4. Enter `-`. This evaluates `12 + 7` and displays **19**.
5. Enter `1`
6. Enter `=`. This evaluates `19 - 1` and displays **18**.

### Edge cases handled

- **Premature `=`**: pressing `=` before both numbers and an operator are entered does nothing harmful.
- **Consecutive operators**: pressing an operator twice (e.g. `2 + +`) does **not** evaluate anything. The calculator keeps only the last operator entered.
- **New input after a result**: typing a digit while a result is displayed starts a new calculation instead of adding the digit to the result.
- **Clear**: wipes all stored data so the user starts fresh.
- **Division by zero**: shows a snarky error message and the calculator keeps working.
- **Long decimals**: results are rounded so they fit the display.

## Project structure

```
Calculator/
├── index.html      # Calculator layout: display and buttons
├── style.css       # Styling
├── javascript.js   # Math functions, operate(), state and event handling
└── README.md
```

