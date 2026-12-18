// String Methods = allow you to manipulate and work with text (strings)

// let username = "Vishwanath";

// username.charAt(0)
// console.log(username.charAt(0));
// console.log(username.length);
// console.log(username.at(0)); //it supports the negative index characters
// console.log(username[0]);
// console.log(username[1]);
// console.log(username.toLowerCase());
// console.log(username.toUpperCase());
// console.log(username.toLocaleLowerCase("en-US"));
// console.log(username.toLocaleUpperCase("en-US"));
// console.log(username.indexOf("s")); 
// console.log(username.indexOf("shwa"));
// console.log(username.lastIndexOf("o"));
// console.log(username.includes("Vishwanath"))
// console.log(username.startsWith("Vishwa"))
// console.log(username.endsWith("nath"));


let phoneNumber = "123-456-7890";

phoneNumber = phoneNumber.replaceAll("-", "")
console.log(phoneNumber)

phoneNumber = phoneNumber.padStart(20, "0");
console.log(phoneNumber);


