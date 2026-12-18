// Method Chaining = Calling one method after another in one continous line of code.
// 

// --- NO Method Chaining ---
let username = window.prompt("Enter your username: ");

username= username.trim();

let letter = username.charAt(0);
letter = username.toUpperCase();

let extraChars = username.slice(1);
extraChars = extraChars.toLocaleLowerCase();
username = letter + extraChars;

console.log(username);

//Method chaining
username = username.trim().charAt(0).toUpperCase() + username.trim().slice(1).toLowerCase();

console.log(username);