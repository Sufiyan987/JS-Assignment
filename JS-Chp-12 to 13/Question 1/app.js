
let char = prompt("Enter a single character")
let ascii = char.charCodeAt(0)

if (ascii >= 48 && ascii <= 57) 
    alert("The character is a Number")
else if (ascii >= 65 && ascii <= 90) 
    alert("The character is an Uppercase Letter")
else if (ascii >= 97 && ascii <= 122) 
    alert("The character is a Lowercase Letter")
else 
    alert("The character is a special character or symbol")
