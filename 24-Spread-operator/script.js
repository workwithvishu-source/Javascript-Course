// spread operator = ... allows an iterable such as an string to be expanded into seperate elements( unpacks the elements )
// 
// 


// let numbers = [1,2,3,4,5,6,7];
// let maximum =  Math.max(...numbers);
// let minimum = Math.min(...numbers);

// console.log(minimum)


// let username = "Vishwanath mudagall";
// let letters = [...username].join("-");

// console.log(letters)


let fruits = ["apple", "orange", "banana"];
let vegetables = ["carrots", "celery", "potatoes"];

let foods = [...fruits, ...vegetables, "eggs", "milk"];
let newFruits = [...fruits];

console.log(newFruits);
console.log(foods)