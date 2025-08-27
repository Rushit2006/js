const { i } = require("./first")

let a = parseInt(prompt("enter your age?"))
if (a < 0) {
    alert("age is invalid")
} else if (a < 9) {
    alert("you are kid")
} else if (a < 18 && a > 9) {
    alert("you are thik about dirve but not drive")
} else {
    alert("you can drive ")
}

console.log("done")
console.log(i)