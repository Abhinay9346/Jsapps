//create a alert after clicking a button by using events.html file
function showAlert(){
    alert("Button Clicked!");
}
let btnresult=document.getElementById("demo");
btnresult.addEventListener('click',showAlert);

//using arrow functions
let btnresult1=document.getElementById("demo1")
btnresult1.addEventListener('click',()=>{
    alert("Arrow Function Button Clicked!");
});
//i want to change the heading colour when i move cursor on the h1
let infovalue=document.getElementById("info");
const mouseoverresult=()=>{
    infovalue.style.color="red";
}
const mouseoutresult=()=>{
    infovalue.style.color="black";
}
infovalue.addEventListener('mouseover',mouseoverresult);
infovalue.addEventListener('mouseout',mouseoutresult);
//on input event
let textvalue=document.getElementById("text");
let samplevalue=document.getElementById("sample");
const oninputresult=()=>{
    let val=textvalue.value;
    samplevalue.innerText=val;
}
textvalue.addEventListener('input',oninputresult);