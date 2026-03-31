// Select the form element
const form = document.getElementById("crapsForm");

// Handle form submission
form.onsubmit = function(event) {
    // Prevent default form submission behavior (page refresh)
    event.preventDefault();

    // Generate two random dice rolls (1-6)
    let die1 = Math.floor(Math.random() * 6) + 1;
    let die2 = Math.floor(Math.random() * 6) + 1;

    // Calculate the sum of the dice
    let sum = die1 + die2;

    // Prepare the output message
    let message = "Die 1: " + die1 + " | Die 2: " + die2 + " | Sum: " + sum + " → ";

    // Apply Craps rules
    if (sum === 7 || sum === 11) {
        message += "CRAPS – you lose!";
    } else if (die1 === die2 && die1 % 2 === 0) {
        message += "You won!";
    } else {
        message += "You pushed!";
    }

    // Output the result to the page using innerHTML
    document.getElementById("output").innerHTML = message;
};