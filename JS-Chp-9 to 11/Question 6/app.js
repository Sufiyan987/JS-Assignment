let sub1 = +prompt("Enter English marks")
let sub2 = +prompt("Enter Urdu marks")
let sub3 = +prompt("Enter Maths marks")

let totalMarks = 300
let obtained = sub1 + sub2 + sub3
let percentage = obtained / totalMarks * 100

let grade
let remarks

if (percentage >= 80) {
  grade = "A+"
  remarks = "Excellent"
} else if (percentage >= 70) {
  grade = "A"
  remarks = "Good"
} else if (percentage >= 60) {
  grade = "B"
  remarks = "You need to improve"
} else {
  grade = "Fail"
  remarks = "Sorry"
}

document.write("<h2>Marks Sheet</h2><br>")
document.write("Total marks : " + totalMarks + "<br>")
document.write("Marks obtained : " + obtained + "<br>")
document.write("Percentage : " + percentage.toFixed(3) + "%<br>")
document.write("Grade : " + grade + "<br>")
document.write("Remarks : " + remarks)
