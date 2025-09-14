// Get the display input element
let display = document.getElementById('display');

// Function to append a value (number/operator) to the display
function appendValue(value) {
    if(display.value === "0") {
        display.value = value; // Replace 0 with the new value
    } else {
        display.value += value; // Append value to the current display
    }
}

// Function to clear the display
function clearDisplay() {
    display.value = ""; // Empty the display
}

// Function to calculate the expression in the display
function calculate() {
    try {
        // Use eval to evaluate the expression (simple and safe for local use)
        display.value = eval(display.value);
    } catch {
        display.value = "Error"; // Display error if invalid expression
    }
}
