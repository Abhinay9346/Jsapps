//objects in JavaScript
//create a object using jersey movie name
let jerseyMovie = {
    title: "Jersey",
    director: "Gowtam",
    releaseYear: 2019,
}
//how to get properties
console.log("Movie Title: " + jerseyMovie.title);


console.log("Director: " + jerseyMovie['director']);

//for in
for (let info in jerseyMovie) {
    console.log(info + ": " + jerseyMovie[info]);
}

//advanced object methods es6+
//object.keys()
Object.keys(jerseyMovie).forEach((key) => {
    console.log(key);
});

//to get only values
//object.values()
Object.values(jerseyMovie).forEach((value) => {
    console.log(value);
});

//to get both key and value
//object.entries()Object.entries(jerseyMovie).forEach((entry) => {
Object.entries(jerseyMovie).forEach((entry) => {
    console.log(entry[0] + " " + entry[1]);
});

//for of 
for (let [info,infovalue] of Object.entries(jerseyMovie)) {
    console.log(info + " " + infovalue);
}

//i  need to experiment with more object methods later in es6+

//nested objects


const myObj = {
    name: "John",
    age: 30,
    cars: [
      {name:"Ford", models:["Fiesta", "Focus", "Mustang"]},
      {name:"BMW", models:["320", "X3", "X5"]},
      {name:"Fiat", models:["500", "Panda"]}
    ]
  }

  //i need only ford model

    console.log( myObj.cars[0].models);

    //cart object 
    const order = {
        products:[
            { pid:1001, pname:"Drone", price:2000,},{ pid:1002, pname:"Ac", price:30000,},
            ],
        shippingAdress:{ street:"123",city:"vadlamudi",zip:"522213",},
        userInfo:{ uid:2001, uname:"Abhi"}
    }
    console.log(order.userInfo.uname);

//how to recognize a post on social media