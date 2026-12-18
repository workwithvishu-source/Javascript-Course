// variable scope = where a variable is recognized and accessible (local vs global)
// 


//local scope --> variable accessed inside the function 
function function1(){
  let x = 1;
  console.log(x);

}

function function2(){
  let x = 2;
  console.log(x);
}

//global scope--> variable accessed outside the function 

let y = 3;
function function3(){
  console.log(y);
}

function function4(){
  console.log(y);
}