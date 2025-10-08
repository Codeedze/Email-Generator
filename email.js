// Reference the input using its ID
const emailInput = document.getElementById('mail'); 
const emailLength = 9;

const lowerCase = 'abcdefghijklmnopqrstuvwxyz';
const numbers = '1234567890';
const symbols = '_';

const allChars = lowerCase + numbers + symbols;

// Generate a random email
function createEmail() {
    let email = '';

    // Add one character from each group for variety
    email += lowerCase[Math.floor(Math.random() * lowerCase.length)];
    email += numbers[Math.floor(Math.random() * numbers.length)];
    email += symbols[Math.floor(Math.random() * symbols.length)];

    // Fill the rest of the email
    while (email.length < emailLength) {
        email += allChars[Math.floor(Math.random() * allChars.length)];
    }

    // Add domain
    email += "@gmail.com";

    // Set the generated email in the input box
    emailInput.value = email;
}

// Copy email to clipboard
function copyEmail() {
    emailInput.select();
    document.execCommand("copy");
    alert("Email copied to clipboard!");
}

// Delete email from input
function deleteEmail() {
    emailInput.value = '';
}
