// function = A section of reusable code.
//            Declare code once, use it whenever you want.
//            call the function to execute that code

// function happyBirthday(username, age){
//   console.log(`Happy birthday dear ${username}`);
  
// }

// happyBirthday("Vishwanath", 22);
// happyBirthday("spongebob", 30);
// happyBirthday("Patrick", 37);

function add(x,y){
  let result = x + y;
  return result;
}

function subtract(x,y){
  return x - y;
}

function multiply(x,y){
  return x * y;
}

function div(x,y){
  return x / y;
}

function isEven(number){
  if (number % 2 === 0){
    return true;
  }
  else{
    return false;
  }
}

function isOdd(number){
  return number % 2 !== 0 ? true : false;
}
function isValidEmail(email){
  if(email.includes("@")){
    return true;
  }
  else{
    return false;
  }
}


console.log(isValidEmail("Vishwa@gmail.com"));


console.log(isOdd(89))
console.log(isEven(12))
console.log(add(2,3));
console.log(subtract(2,3));
console.log(multiply(2,3));
console.log(div(2,3));


