const passwordBox = document.getElementById("password");
const length = 10;

const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const symbol = "@#$%^&()_+~|}{[]></-=";

// Combine all characters into one string
const allChars = upperCase + lowerCase + number + symbol;

function  createPassword() {

    let password = "";

    // Ensure password has at least one uppercase, lowercase, number, and symbol
    password += upperCase[Math.floor(Math.random() * upperCase.length)];
    password += lowerCase[Math.floor(Math.random() * lowerCase.length)];
    password += number[Math.floor(Math.random() * number.length)];
    password += symbol[Math.floor(Math.random() * symbol.length)];

    // Fill the rest of the password until it reaches the desired length
    while(length > password.length) {
        password += allChars[Math.floor(Math.random() * allChars.length)];
    }

    // display passwor into imput box
    passwordBox.value = password;
}

function copyPassword() {

    if (!passwordBox.value) {
        alert("No password to copy!");
        return;
    }

    navigator.clipboard.writeText(passwordBox.value)
        .then(() => {
            alert("Password copied to clipboard!");
    })
    .catch(err => {
        console.error("Failed to copy: ", err);
    });

}