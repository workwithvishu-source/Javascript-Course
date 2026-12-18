// Logical Operators = used to combine or manipulate boolean values(true or false)

// AND = &&
// OR = ||
// NOT = !

// and
let age = 22;
let hasID = true;

console.log(age >= 18 && hasID);


let marks = 80;

if (marks >= 35 && marks <= 100) {
    console.log("Valid marks");
}
else {
    console.log("Invalid marks");
}

//or
let isWeekend = false;
let isHoliday = true;

console.log(isWeekend || isHoliday);

let day = "Sunday";

if (day === "Saturday" || day === "Sunday") {
    console.log("It's a weekend!");
}
else {
    console.log("It's a working day!");
}


//Not
let isRaining = false;

console.log(!isRaining);

let isLoggedIn = false;

if (!isLoggedIn) {
    console.log("Please login first");
}
else {
    console.log("Welcome!");
}