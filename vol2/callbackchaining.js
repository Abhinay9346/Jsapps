const studentDetails=()=>{
    console.log("student info");
    setTimeout(() => {
        let rollnumbers=[1,2,3,4,5];
        console.log(rollnumbers);
        setTimeout((rollnum) => {
            let data={
                sname:"sandy",
                qualification:"B.Tech"
            }
            console.log(`student name is ${data.sname} qualification is ${data.qualification} and roll number is ${rollnum}`);
        }, 2000, rollnumbers[1]);
    }, 2000);
}
studentDetails();
//if we  implemented callback function here it will lead to callback hell problem