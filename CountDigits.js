let a = parseInt(prompt("enter any number")) //456
let len = a
let r = 1
i = 0

while (len != 0) {
    r = len % 10
    len = parseInt(len / 10)
    i++
}

console.log(i)