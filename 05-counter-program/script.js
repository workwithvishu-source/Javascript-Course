// Counter Program
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const increaseBtn = document.getElementById("increaseBtn");

let count = 0;

increaseBtn.onclick = function(){
  count = count + 1;
  countLabel.textContent = count;
  
}
decreaseBtn.onclick = function(){
  count = count - 1;
  countLabel.textContent = count;

}
resetBtn.onclick = function(){
  count = 0;
  countLabel.textContent = count;

}
