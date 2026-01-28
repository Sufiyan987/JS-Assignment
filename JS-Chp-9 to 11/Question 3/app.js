
let signalColor = prompt("Enter traffic signal color (red / yellow / green)")

if (signalColor === "red") {
    console.log("Must Stop")
} else if (signalColor === "yellow") {
    console.log("Ready to move")
} else if (signalColor === "green") {
    console.log("Move now")
} else {
    console.log("Invalid signal color")
}
