
let secretNumber = 7

let userGuess = +prompt("Guess the secret number (1-10)")

if (userGuess === secretNumber) 
    alert("Bingo! Correct answer")
else if (userGuess + 1 === secretNumber || userGuess - 1 === secretNumber) 
    alert("Close enough to the correct answer")
else 
    alert("Try again!")
