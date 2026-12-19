# Calculator

A browser calculator built with plain HTML, CSS and JavaScript. It handles the four basic operations, chains calculations one pair at a time, and covers the usual edge cases, like a premature `=` or dividing by zero.

**Live demo:** https://kendhrn.github.io/Calculator/

![Demo: chaining 12 + 7 − 1 = 18, dividing by zero, and 1.5 × 2 = 3](images/demo.gif)

## Features

- Addition, subtraction, multiplication and division
- Digit buttons that update a live display
- An `=` button that evaluates the current operation
- A **Clear** button that resets all stored state
- Chained operations: one pair of numbers is evaluated at a time
- Long decimal results are rounded to 5 decimal places so they don't overflow the display
- A snarky error message (`Not today:)`) on division by zero instead of a crash
- Decimal input with a `.` button. Only one decimal point is allowed per number, and the button is disabled while the current number already has one.
- **Backspace** (`⌫`) button to undo the last digit, decimal point or operator
- Keyboard support:

  | Key | Action |
  | --- | --- |
  | `0`–`9` | Digits |
  | `+` `-` `*` `/` | Operators |
  | `.` | Decimal point |
  | `Enter` or `=` | Equals |
  | `Backspace` | Undo the last input |
  | `Escape` | Clear |

## How it works

### Math functions

| Function | Description |
| --- | --- |
| `add(a, b)` | Returns `a + b` |
| `subtract(a, b)` | Returns `a - b` |
| `multiply(a, b)` | Returns `a * b` |
| `divide(a, b)` | Returns `a / b`, or `undefined` when `b === 0` |
| `operate(op, a, b)` | Calls the matching function above |

### State

An operation is made of three parts, each kept in its own variable, plus the last result:

| Variable | Holds |
| --- | --- |
| `firstNumber` | The first number, as a string while it's being typed |
| `operator` | The selected operator (`+`, `-`, `*` or `/`) |
| `secondNumber` | The second number, as a string while it's being typed |
| `result` | The last result, or `""` when no result is showing |

Numbers are kept as **strings** while typing, so `"1" + "2"` gives `"12"`. They are converted with `Number()` only when calculating.

### Other functions

| Function | Description |
| --- | --- |
| `appendDigit(event)` | Adds a digit to the current number. Starts a new calculation if a result is showing. |
| `appendOperator(event)` | Stores the operator. If a full pair is waiting (e.g. `12 + 7 -`), evaluates it first and uses the result as the new first number. |
| `calculate()` | Evaluates the current operation, shows the error message on division by zero and rounds the result |
| `decimal()` | Adds a decimal point to the current number (`0.` if the number is empty) |
| `updateDecimalButton()` | Disables the `.` button when the current number already has a decimal point |
| `displayCalc(value)` | Updates the display |
| `clearCalculation()` | Resets all variables to their starting state |

Operator buttons show `÷`, `×` and `−`, but store the symbol `operate()` expects in a `data-op` attribute. Keyboard input finds the matching button and calls `.click()` on it, so it reuses the same logic as mouse clicks.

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

- **Premature `=`**: pressing `=` before both numbers and an operator are entered does nothing.
- **Consecutive operators**: pressing an operator twice (e.g. `2 + +`) does **not** evaluate anything. The calculator keeps only the last operator entered.
- **New input after a result**: typing a digit or `.` while a result is displayed starts a new calculation instead of adding to the result.
- **Operator after a result**: pressing an operator after a result (e.g. `12 + 7 =` then `+ 3 =`) continues from the result, giving `22`.
- **Clear**: wipes all stored data so the user starts fresh.
- **Division by zero**: shows `Not today:)` and resets, so the calculator keeps working.
- **Long decimals**: results are rounded to 5 decimal places. This also fixes floating-point quirks such as `0.1 + 0.2`.
- **One decimal point per number**: `12.3.5` can't be typed, by mouse or keyboard.
- **Backspace on a result**: does nothing, since a result isn't user input.

## Project structure

```
Calculator/
├── index.html      # Calculator layout: display and buttons
├── style.css       # Styling (CSS Grid keypad, VT323 display font)
├── javascript.js   # Math functions, state and event handling
├── images/
│   └── demo.gif
└── README.md
```
