// string slicing = creating a substring fromm a portion of another string
// 
// string.slice(start, end)


// const fullName = "vishwanath Mudagall";

// let firstName = fullName.slice(0,2);
// let lastName = fullName.slice(11,8)

// let firstChar = fullName.slice(0,1);
// let lastChar = fullName.slice(-1);


// console.log(firstName);
// console.log(lastName);
// console.log(firstChar);
// console.log(lastChar);


// const fullName = "Vishwanath Mudagall";

// let firstName = fullName.slice(0, fullName.indexOf(" "));

// let lastName = fullName.slice(fullName.indexOf(" ") + 1)

// console.log(firstName);
// console.log(lastName);

let email = "vishwa@gmail.com";
let username = email.slice(0,email.indexOf("@"));

let extension = email.slice(email.indexOf("@") + 1);

console.log(username)
console.log(extension)