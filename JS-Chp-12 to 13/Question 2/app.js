
let num1 = prompt("Enter the first integer")
let num2 = prompt("Enter the second integer")

num1 = Number(num1)
num2 = Number(num2)

if (num1 > num2) 
    alert(num1 + " is larger")
else if (num2 > num1) 
    alert(num2 + " is larger")
else 
    alert("Both numbers are equal")
