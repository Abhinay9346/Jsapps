// functions in js
function showMessage() {
    console.log("Welcome to Js functions");
}

//function with parameters
function addNumbers(a,b) {
    console.log("Sum is: " + (a + b));

}
addNumbers(10, 20);

//how to return value from function
function multiplyNumbers(x, y){
    return x * y; let result = multiplyNumbers(5, 4);
    console.log("Multiplication is: " + result);
}

//new function syntax - ES6 Arrow functions
const arrowdemo = () => {
    console.log("This is an arrow function");
}

//arrow function with parameters
const sumNumbers = (a, b) => {
    return a + b;
}