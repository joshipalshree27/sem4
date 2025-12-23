var a=10
var a=20
console.log(a)             //20


var a=10
a=30
console.log(a)                //20  20

var a=10
let a=45
console.log(a)                  // syntax error

// ---------------------------------------------------------------------------------------------------------------------------------------------------

let b=20
b=45
console.log(b)                  //45


let b=20
let b=45
console.log(b)                     // syntax error


let b=20
var b=45
console.log(b)                    //syntax error

// ---------------------------------------------------------------------------------------------------------------------------------------------------

const b=20
b=45
console.log(b)                   //type error


const b=20
const b=45
console.log(b)                 //syntax error


const b=20
let b=45
console.log(b)                   //syntax error


const b=20
var b=45
console.log(b)                   //syntax error