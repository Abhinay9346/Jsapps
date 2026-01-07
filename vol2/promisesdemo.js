//promisesdemo.js
const movieRating=new Promise((resolve,reject)=>{
    let rating=4;
    if(rating>4){
        resolve("good movie");
    }
    else{
        reject("wast of your time");
    }
});
//to call promise
movieRating.then((result) =>{
    console.log(result);
}).catch((result)=>{
    console.log(result);
})