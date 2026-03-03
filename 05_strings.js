const name = "Sohail"
const repoCount = 50

console.log(name + repoCount + "Value");
//its an old version and unreadable//should not prefer

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);
// this is new type


const gameName = new String('SohailSh')
console.log(gameName[0]);//S

//some functions

console.log(gameName.length);//8
console.log(gameName.toUpperCase());//SOHAILSH
console.log(gameName.charAt(2));//h
console.log(gameName.indexOf('S'));//0

const anotherString = gameName.substring(0 , 4)//Soha
console.log(anotherString);// make an substring of your required index number

const newString = gameName.slice(-7 , 5)//ohai
console.log(newString);//0//in slice we can use the negative numbers 
// for this case 
//S=-8 , o=-7 , h=-6 and so on...


//use of trim//it elininate the extra white spaces from string at starting and ending
const newStringtwo = "   Sohail"
console.log(newStringtwo);//   Sohail
console.log(newStringtwo.trim());//Sohail

//url
const url = "https://Sohail.com/md%20ali"
console.log(url.replace('%20','-'));//https://Sohail.com/md-ali

console.log(url.includes('ali'));//true
console.log(url.includes('Yeippi'));//false

console.log(url.split('/'));//[ 'https:', '', 'Sohail.com', 'md%20ali' ]