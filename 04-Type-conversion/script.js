//Type conversion = change the datatype of a value to another
//                  (strings, numbers, booleans)


// let age = window.prompt("How old are you?");

// age = age + 1;

// console.log(age, typeof age);


// let x = "pizza";
// let y = "pizza";
// let z = "pizza";


// x = Number(x);
// y = String(y);
// z = Boolean(z);

// console.log(x, typeof x);
// console.log(y, typeof y);
// console.log(z, typeof z);

//const = a variable that can't be changed
// 

let pi = 3.14159
let radius;
let circumference;

let PI = 3.142; 



radius = window.prompt("Enter the radius of a circle");

circumference = 2 * pi * radius;

console.log(circumference)

document.getElementById('mySubmit').onclick = function(){
  radius = document.getElementById("myText").value ;
  radius = Number(radius);
  circumference = 2 * PI * radius;
  document.getElementById("myH3").textContent = circumference + "cm"
}