// 1. Function Declaration: We define what the function does here [cite: 18, 19]
function greetBasic() {
    // console.log sends the message to the browser's developer tool [cite: 3, 21]
    console.log("Hello there!"); 
}

// 2. Calling the function: The code inside greetBasic() won't run until we call it [cite: 22]
greetBasic();

// Function takes two numbers, 'a' and 'b' [cite: 36]
function addNumbers(a, b) {
    // It calculates the sum and prints it immediately [cite: 38]
    console.log(a + b);
}

// Calling the function with different pairs of numbers (arguments) [cite: 40, 41]
addNumbers(3, 4); // Outputs 7
addNumbers(2, 9); // Outputs 11

// Function takes two numbers, 'a' and 'b' [cite: 36]
function addNumbers(a, b) {
    // It calculates the sum and prints it immediately [cite: 38]
    console.log(a + b);
}

// Calling the function with different pairs of numbers (arguments) [cite: 40, 41]
addNumbers(3, 4); // Outputs 7
addNumbers(2, 9); // Outputs 11

// Function that returns a value instead of just logging it [cite: 44, 46]
function getSum(a, b) {
    return a + b; // The 'return' keyword ends the function and sends back the result [cite: 46]
}

// parseFloat converts the text from prompt() into a decimal number [cite: 48]
let num1 = parseFloat(prompt("Enter first number: ")); 
let num2 = parseFloat(prompt("Enter second number: "));

// We call getSum and store the returned value in the 'result' variable [cite: 50]
let result = getSum(num1, num2);

// Finally, we display the stored result [cite: 52]
console.log("The sum is " + result);