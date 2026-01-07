let numberofdays=1000;
let year=365;
let month=30;
let resultyears=numberofdays/year;
console.log(Math.floor(resultyears));

numberofdays=numberofdays%year;

let resultmonths=numberofdays/month;
console.log(Math.floor(resultmonths));

console.log(numberofdays%month);