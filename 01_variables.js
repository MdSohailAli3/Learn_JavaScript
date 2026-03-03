

const accountId = 123456 
     // change nhi kr sakte
let accountEmail = "sohail@gmail.com"
var accountPassword = "982004"
accountCity = "Jaipur"
let accountState;
              // agar kisi bhi variable ko value nhi denge to wo undefine print hoga
     /*
prefer not to use var
because of issue in block scope and function scope
   */

// accountId = 2 // not allowed //because its in const keyword

accountEmail = "hc@gmail.com"
accountPassword = "12345654322"
accountCity = "Bengaluru";




console.log(accountId);

console.table([accountId, accountEmail, accountPassword, accountCity, accountState])

