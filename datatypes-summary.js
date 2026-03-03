// primitive

// 7 types: String, Number, Boolean, null, Undefined, Symbol, Bigint

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;//undefined stored value

const id = Symbol('123')
const anotherId = Symbol('123')
console.log(anotherId==id) //false
            // symbol ka kaam hi yahi he agar value bhi same pass karoge 
            //to bhi result ki value same nhi hogi

const bigNumber = 143987287507909307107387n//represt n as an big int//
                  
// reference(non primitive)

// Array, Objests, Functions

const heroes = ["shaktiman", "spiderman", "batman"]//this is arrays
// curly braces ke andr objects hote he
/*  
{
    name: "sohail"
    age: 19
}
    */
//or another representation
let myobj = {
    name: "sohail",
    age: 19,
}
//console.log(myobj)//prints whole obj with curly braces 
//console.log(heroes)

const myFunction=function(a){
    console.log("hello World!");
}

console.log(a)

