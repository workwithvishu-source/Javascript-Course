//How to accept user input

//1. Easy way = window prompt
//2. Professional way = html textbox


//1. Easy way
// let username;
// username = window.prompt("what's your username?");

// console.log(username)


//2. Professional way 
let username;

document.getElementById("mySubmit").onclick = function(){
  username = document.getElementById("myText").value;
  console.log(username);

  document.getElementById("myH1").textContent = `Hello ${username}`
}