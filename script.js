const timer = 2;
let amountTime = timer * 60;

const button = document.querySelector("#btn");
const par = document.querySelector("#countdown");

button.addEventListener("click", () => {
    par.style.display = "block";
})

function calculateTimer(){
    const countdown = document.querySelector("#countdown");
    let minutes = Math.floor(amountTime/60);
    let seconds = amountTime % 60;

    if(minutes < 10){
        minutes = "0" + minutes;
    }

    if(seconds < 10){
        seconds = "0" + seconds;
    }

    countdown.textContent = `${minutes} : ${seconds}`;
    amountTime--;

    if(amountTime < 0){
        stopTimer();
        amountTime = 0;
    }
    
function stopTimer(){
    clearInterval(timerId);
}
}

let timerId = setInterval(calculateTimer, 1000);

button.addEventListener("click", () => {
    par.style.display = "block";
})