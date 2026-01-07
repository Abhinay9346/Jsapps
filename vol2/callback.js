//callback function in synchronous programming
console.log("HI");
let prices=[20000,30000,40000,50000]
let newprices=prices.filter((value)=>{ //callback function  
return value>30000
})
console.log(newprices);
console.log("BYE");