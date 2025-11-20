// 🧣 In Javascript… # 🦃
// Create an array named secretWords to hold possible secret words
const secretWords = [
    "farts",
    "hello",
    "apple",
    "level",
    "radar",
    "sassy",
    "bobby",
    "civic",
    "eerie",
    "mamma",
    "ninja",
    "sussy",
];
// Randomly select one of the secret words
const randomIndex = Math.floor(Math.random() * secretWords.length);
const secretWordLetters = secretWords[randomIndex].split("");
// Create an array named guessedLetters to hold the current CORRECTLY guessed letters. Do NOT save the incorrect guesses. 
// It will start as ‘ _ ‘, ‘ _ ‘, ‘ _ ‘ and end up looking like ‘F’, ‘O’, ‘X’ at the end of the game.
let guessedLetters = ["_", "_", "_", "_", "_"];
// Write a function called guessLetter that requires one argument: checkLetter
function guessLetter(checkLetter) {
    let found = false;
    // Loop through the secret word letters and see if checkLetter is in there.
    for (let i = 0; i < secretWordLetters.length; i++) {
        // If the guessed checkLetter IS a secret word letter
        if (checkLetter === secretWordLetters[i]) {
            // change the guessed letters array
            guessedLetters[i] = checkLetter;
            // update the guessed letter display (for example, ‘F _ _’)
            document.getElementById("guessedLettersDisplay").innerText = guessedLetters.join(" ");
            // clear the text input
            document.getElementById("letterInput").value = "";
            // congratulate the user
            document.getElementById('correctGuessesDisplay').innerHTML += "<br><br> Great! '" + checkLetter + "' is in the word! <br>";
            found = true;
        }
    }
    // If the guessed checkLetter is NOT a secret word letter
    if (!found) {
        // tell the user to try again
        document.getElementById('incorrectGuessesDisplay').innerHTML += "<br><br> '" + checkLetter + "' is not in the word. Try again! <br>";
        // clear the text input
        document.getElementById("letterInput").value = "";
    }
    // figure out if there are any more letters that need to be guessed, and if not, congratulate the user for winning the game.
    for (let j = 0; j < guessedLetters.length; j++) {
        if (guessedLetters[j] === "_") {
            return;
        }
    }
    alert("Congratulations! You've guessed the word: " + secretWordLetters.join(""));
   window.location.reload();
}
