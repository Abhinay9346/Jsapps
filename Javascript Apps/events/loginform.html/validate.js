//js validation
function validate(){
    //request data gathering logic
    let uname=document.getElementById("username").value;
    let pass=document.getElementById("password").value;

//form validation logic
if(uname=="" ){
    alert="Boss please enter username";
    return false;

}}

if(pass==""){
    alert="Boss please enter password";
    return false;
}
return true;