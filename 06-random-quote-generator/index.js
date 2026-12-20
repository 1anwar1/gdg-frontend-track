
const password = document.getElementById("password");

password.addEventListener("input", function () {
  if (password.value.length < 8) {
    password.setCustomValidity("Password must be 8 characters");
  } else {
    password.setCustomValidity("");
  }
});


///////////////////////////////////////////////////////
//bonus questions : 
//1:



//2:
// function sum(...values){
//     let sum=0;
//     values.forEach((value)=>{
//         sum+=value;
//     })
//     return sum;
// }

// console.log(sum(1,2,3,4,5,6));

//issue : name is defined twice so js reads the last defined one
//correction:
// const x = "5"

// const stu = {
//     name: "ahmed",
//     age: null,
//     course: ["c++", "py"],
//     grade: "a+",
//     sayHi() {
//         console.log("hi", stu.name)
//     },
//     gender: "male",
//     x: x,
//     address: {
//         city: "cairo",
//         cont: "egypt",
//     }
// }

// stu.sayHi()
