//multi line string in es6 using backtick
let info=`Welcome to IT
Welcome to vignan
welcomme to MERN stack `;
console.log(info);

//string interpolation
let FirstName="Abhinay";
let LastName="Nagireddi";
console.log(`${FirstName} ${LastName}`);

//array destructuring
let pnames=["Realme","LG","Vivo"];
let [Brand1,Brand2,Brand3]=pnames;
console.log(Brand1);
console.log(Brand2);
console.log(Brand3);

//object destructing
movieinfo={
    moviename:"Bahubali",
    heroname:"Prabhas",
    director:"Rajamouli"
};
let {moviename,heroname,director}=movieinfo;
console.log(moviename);
console.log(heroname);
console.log(director);

