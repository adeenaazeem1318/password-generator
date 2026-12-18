
function generatePassword() {

    // Ask for password length
    let length = parseInt(prompt("Enter password length:"));

    // Validate password length
    if (length < 8) {
        alert("Password must be at least 8 characters.");
    }
    else if (length > 20) {
        alert("Maximum 20 characters allowed.");
    }
    else if (isNaN(length)) {
        alert("Please enter a valid number.");
    }
    else {

        // Create four arrays
        let lowercase = "abcdefghijklmnopqrstuvwxyz".split("");
        let uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
        let numbers = "0123456789".split("");
        let symbols = ["!", "@", "#", "$", "%", "&", "*"];

        let allArrays = [lowercase, uppercase, numbers, symbols];

        let password = "";

        // Generate random password
        for (let i = 0; i < length; i++) {

            let randomArray = Math.floor(Math.random() * allArrays.length);

            let selectedArray = allArrays[randomArray];

            let randomCharacter = Math.floor(Math.random() * selectedArray.length);

            password += selectedArray[randomCharacter];
        }

        // Show password
        alert("Your password is: " + password +
              " (Length: " + password.length + ")");
    }
}
