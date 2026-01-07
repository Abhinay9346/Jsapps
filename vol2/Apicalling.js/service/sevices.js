//api calling using async await
const getdetails = async()=>{
    //request data gathering logic
    let userid = document.getElementById("userid").value;
    let para = document.getElementById("simple");
    let result=document.getElementById("sample");
    //validation logic
    if(userid==""){
        alert("Please enter user id");
        return;
    }
    para.style.display="block";
    //business logic
    try {
        const [userres,postres]=await Promise.all([
        fetch(`https://jsonplaceholder.typicode.com/users/${userid}`),
        fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userid}`)
       ])
       const userdata=await userres.json();
       const postdata=await postres.json();
       result.innerHTML=`<h3>${userdata.name} <p>${userdata.email}</p></h3> <h3>Posts</h3><ul> ${postdata.map(item =>
        `<li><h4>${item.title}</h4><p>${item.body}</p></li>`).join('')}</ul>`;
    } 
    catch (error) {
         result.innerHTML = "<h3>Something went wrong</h3>";
    }
}