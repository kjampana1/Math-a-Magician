# Advanced Calculator

A responsive browser-based calculator with basic and scientific calculation modes. The app is built with plain HTML, CSS, and JavaScript, so it runs locally without any build tools or external dependencies.

## Features

- Basic calculator mode for addition, subtraction, multiplication, division, decimals, percentages, and clearing/deleting input
- Scientific calculator mode with trigonometric functions, inverse trigonometric functions, square root, logarithms, natural log, powers, constants, sign toggle, and reciprocal input
- Keyboard support for numbers, operators, Enter, Backspace, Escape, and decimals
- Responsive layout for desktop and mobile screens
- Error handling for invalid expressions and non-finite results

## Technologies Used

- HTML
- CSS
- JavaScript

## Getting Started

1. Clone or download this project.
2. Open `index.html` in a web browser.
3. Use the Basic or Scientific toggle to switch calculator modes.

No installation is required.

## Keyboard Shortcuts

- `0-9`: Enter numbers
- `.`: Add a decimal point
- `+`, `-`, `*`, `/`, `%`: Add operators
- `Enter` or `=`: Calculate the result
- `Backspace`: Delete the last character
- `Escape`: Clear the display

## Project Structure

```text
Calculator/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## File Overview

- `index.html`: Defines the calculator interface and button layout.
- `styles.css`: Handles the calculator layout, colors, responsive design, and button states.
- `script.js`: Manages input, mode switching, keyboard controls, expression evaluation, and display updates.

## Notes

Scientific functions use JavaScript's built-in `Math` methods. Trigonometric inputs and inverse trigonometric outputs are handled in degrees.
