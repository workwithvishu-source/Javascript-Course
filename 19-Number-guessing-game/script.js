//Number Guessing game


const minNum = 50;
const maxNum = 100;

const answer = Math.random() * (maxNum - minNum + 1);



let attempts = 0;
let guess;
let running = true;

while(running){
  guess = window.prompt(`Guess a number between ${minNum} - ${maxNum}`)

  guess = Number(guess);
  console.log(typeof guess, guess);

  if(isNaN(guess)){
    window.alert("Please enter a valid number");
  }
  else{
    attempts++;
    if(guess < answer){
      window.alert("TOO LOW! TRY AGAIN!");
    }
    else{
      window.alert(`CORRECT! The answer was ${answer}. It took you ${attempts}  attempts.`)
      running = false;
    }


    //Which is the best
    // which 
  }



}