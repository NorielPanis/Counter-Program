// COUNTER PROGRAM

window.prompt("Hello user! Welcome to a Web Counter Program");
let username = window.prompt("What is your name user?");

console.log(username);

const decreaseButton = document.getElementById("DecreaseButton");
const resetButton = document.getElementById("ResetButton");
const increaseButton = document.getElementById("IncreaseButton");
const CountLabel = document.getElementById("CountLabel");
let count = 0;

increaseButton.onclick = function(){
    count++;
    CountLabel.innerHTML = count;
}
decreaseButton.onclick = function(){
    count--;
    CountLabel.innerHTML = count;
}
resetButton.onclick = function(){
    count = 0;
    CountLabel.innerHTML = count;
}