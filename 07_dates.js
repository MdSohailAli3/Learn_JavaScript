let myDate = new Date()

// console.log(myDate);
//2024-04-28T16:33:22.048Z

// console.log(typeof(myDate));
//object

// console.log(myDate.toDateString());
//Sun Apr 28 2024

// console.log(myDate.toISOString());
//2024-04-28T16:35:55.810Z

// console.log(myDate.toJSON());
//2024-04-28T16:38:21.666Z

// console.log(myDate.toLocaleDateString());
//28/4/2024

// console.log(myDate.toLocaleString());
//28/4/2024, 10:09:53 pm

// console.log(myDate.toLocaleTimeString());
//10:10:34 pm

// console.log(myDate.toString());
//Sun Apr 28 2024 22:11:21 GMT+0530 (India Standard Time)

// console.log(myDate.toTimeString());
//22:11:56 GMT+0530 (India Standard Time)

// console.log(myDate.toUTCString());
//Sun, 28 Apr 2024 16:42:49 GMT

// console.log(myDate.getTimezoneOffset());
//-330


// let myCreatedDate = new Date(2024, 3, 28)//month start from 0
// console.log(myCreatedDate.toDateString());
//Sun Apr 28 2024

// let myCreatedDate = new Date(2024, 3, 28, 22,23)//month start from 0
// console.log(myCreatedDate.toLocaleString());
//28/4/2024, 10:23:00 pm

let myCreatedDate = new Date("2024-04-28")//month start from 0
// console.log(myCreatedDate.toLocaleDateString());
//28/4/2024


let myTimeStamp = Date.now()
// console.log(myTimeStamp);//it gives miliseconds  from 1970

// console.log(myCreatedDate.getTime());

// console.log(Math.floor(myCreatedDate.getTime()/1000));//floor used to remove decimal



let newDate=new Date()
// console.log(newDate.getMonth());// 3, beacuse start from 0,, use +1
// console.log(newDate.getFullYear());// 2024

newDate.toLocaleString('default',{
    weekday: "long"
})

console.log(newDate.toLocaleString('default',{
    weekday: "short"
}));// for long---> Sunday, for short ---> Sun, for narrow---> S