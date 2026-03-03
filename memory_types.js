//-------memory

//  STack([primitive])     &     Heap([non primitive])


//stack usually copy the value, so if you change the other value it does not affect the previous one

// heap make an reference so u can change the previous one with the new one

let studying = "javascript"

let done_studying = studying

done_studying = "c"
console.log(done_studying)// c
console.log(studying);// javascript

//now

let userOne = {
    email: "abc@gmail.com",
    upi: "md@ybl",
}

let userTwo= userOne

userTwo.email = "hello@gmail.com"

console.log(userOne.email);
console.log(userTwo.email);// both prints hello@gmail.com
//because they are connected with each other as an reference
