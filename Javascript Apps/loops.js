//for
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

//while
let j=1;
while (j <= 10) {
    console.log(j);
    j++;
}

//do-while
let k=1;
do{
    console.log(k);
    k++;

}
 while(k <= 10);

 //Advanced loops in JS for in and for of
 //These loops are used to work with iterables (strings,arrays,objects)

 //for of loop
 let pnames = ["samsung","iphone","realme","oneplus"];
 for (let names of pnames){
    console.log(names)

 } 

let employeeinfo={
    empid:101,
    empname:"Abhi",
    salary:75000
}

for( let info in employeeinfo){
    console.log(employeeinfo[info]);
}