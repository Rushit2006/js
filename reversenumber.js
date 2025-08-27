let a = parseInt(prompt("enter your number")); //123
let len = a; //1
let i = 0;
let rem = 0;
let res = 0

while (len != 0) {
    rem += len % 10
    len = parseInt(len / 10);
    i++;
}

console.log(rem)