
// a
let a = 4
if (++a === 5) {
  alert("given condition for variable a is true")
}

// b
let b = 82
if (b++ === 83) {
  alert("given condition for variable b is true")
}

// c
let c = 12

if (c++ === 13) {
  alert("condition 1 is true")
}

if (c === 13) {
  alert("condition 2 is true")
}

if (++c < 14) {
  alert("condition 3 is true")
}

if (c === 14) {
  alert("condition 4 is true")
}

// d
let materialCost = 20000
let laborCost = 2000
let totalCost = materialCost + laborCost

if (totalCost === laborCost + materialCost) {
  alert("The cost equals")
}

// e
if (true) {
  alert("True")
}

if (false) {
  alert("False")
}

// f
if ("car" < "cat") {
  alert("car is smaller than cat")
}
