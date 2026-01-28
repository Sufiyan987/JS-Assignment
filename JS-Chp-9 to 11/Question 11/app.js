
let num1 = prompt("Enter the first number")
let num2 = prompt("Enter the second number")
let operation = prompt("Enter operation (+, -, *, /, %)")

num1 = Number(num1)
num2 = Number(num2)

if (operation === "+") 
    alert("Result: " + (num1 + num2))
else if (operation === "-") 
    alert("Result: " + (num1 - num2))
else if (operation === "*") 
    alert("Result: " + (num1 * num2))
else if (operation === "/") 
    alert("Result: " + (num1 / num2))
else if (operation === "%") 
    alert("Result: " + (num1 % num2))
else 
    alert("Invalid operation")
