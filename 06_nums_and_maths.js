
const score = 400
// console.log(score);//400

const balance = new Number(100)
// console.log(balance);//[Number: 100]

/*constructor: 
ƒ Number()

toExponential: 
ƒ toExponential()

toFixed: 
ƒ toFixed()

toLocaleString: 
ƒ toLocaleString()

toPrecision: 
ƒ toPrecision()

toString: 
ƒ toString()

valueOf: 
ƒ valueOf()*/

// console.log(balance.toString().length);//3
// console.log(balance.toFixed(2));//100.00

const otherNumber = 23.8966
// console.log(otherNumber.toPrecision(4));//23.90
// console.log(otherNumber.toPrecision(3));//23.9
// console.log(otherNumber.toPrecision(2));//24

const hundreds = 10000000
// console.log(hundreds.toLocaleString('en-US'));//10,000,000
// console.log(hundreds.toLocaleString('en-IN'));//1,00,00,000

// -------------Maths-------------------

 console.log(Math);
// console.log(Math.abs(-4));//convert -ve into +ve only
// console.log(Math.round(4.6));//5
// console.log(Math.ceil(4.1));//5
// console.log(Math.floor(4.9));//4
// console.log(Math.min(4,5,3,2,8));//2
// console.log(Math.max(4,5,3,2,8));//2

// console.log(Math.random());//random value from 0 to 1 of 18 characters(0.(17))
// console.log((Math.random()*10)+1);//plus one is done because to eliminate the zero case(0.012...)
console.log(Math.floor((Math.random()*10)+1));//1 to 10 random number

//if max and min is given(range)
const min = 10
const max = 25
console.log(Math.floor(Math.random() * (max - min + 1)) + min) //10 to 25
