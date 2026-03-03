/*let score = 33
               // hame iska type pata karna hoga jese kabhi backend pr kaam krte he to 
               //pata nhi chalta he ki ye value no.  he ya fir string he isliye hum type pata krte he;

console.log(typeof score);
console.log(typeof (score));
                            // dono tarike se likh sakte he
// 33 ko "" in ke andar likhenge to sring ayega
// let score = "33" => string output ayega( type of nikalne ke baad)                          

let valueInNumber = Number(score)
 // 33 ki jagah "33" likhne pr wo string ban 
 //jayega to usko number banane ke liye hum ye variable use karte he
 // jiske baad type of nikalne se number output aayega


console.log(typeof valueInNumber);
 // number output aa rha he agar "33" likhenge 
 //to nhi to wese bhi no. hi print hoga
console.log(valueInNumber); 
   // 33 output
 // if score = "33abc"
 //output=> string,string,number,NaN(not a number)
 // mtlb type of to number hora he pr usko print krne pr NaN aa rha he 
   

  // if score = null
  // output=> object,object,number,0
  // score = "null"
 //             , , ,NaN


  //  if score = undefined
  // output=> undefined, undefined, number, NaN
                          
  // score = "undefined"
   // string, string,number,NaN
                        
                          
 // = true
  // boolean,boolean, number, 1
                          
  // = "sohail"
  // string,string, number, NaN

let isLoggedIn = 1

let booleanIsLoggedIn = Boolean(isLoggedIn) // convert kra deta he ye
console.log(booleanIsLoggedIn);
  // true

  // = ""
  // false

 //= "Sohail"
 // true

let someNumber = "33abc"
console.log(typeof someNumber); //=> string;

let stringNumber = Number(someNumber)  // number ko humne string bana diya
console.log(typeof stringNumber); //=> string;
console.log(stringNumber); */
//****************** operatios ********************** */
let value = 3
let negValue = -value
console.log(negValue);


//console.log(2+2); //and many more arithmatic operations
let str1 = "hello!"
let str2 = " Sohail"
let str3 = str1 + str2
console.log(str3); //hello! Sohail

console.log("1" + 2)//12
console.log( 1 + "2" )//12
console.log("1" + 2 + 2);//122
console.log(1 + 2 + "2");//32

console.log(+true)//1
console.log(+"")//0

