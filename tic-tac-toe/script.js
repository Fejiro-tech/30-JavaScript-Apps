const main = document.getElementById("main");
const grid = document.getElementById("grid");
const boxes = []; // to store all 9 boxes

const player1 = "X";
const player2 = "O";
let currentPlayer = player1;

const startBtn = document.getElementById("start");
const resetBtn = document.getElementById("reset");

let gameActive = false; // track if game is running

let countDownInterval;
let timerInterval;
let seconds = 0;

const winningConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Create 9 boxes for the grid
for (let i = 0; i < 9; i++) {
  let box = document.createElement("div");
  box.classList.add("box"); 
  box.id = i
// box.innerHTML = i;

  // Handle box click
  box.addEventListener("click", () => {
    // if(!gameActive) return; // ignore if game not active

    // debugger
    if (box.innerHTML != "") {
      return;
    }

    box.innerHTML = currentPlayer;

    if (currentPlayer === player1) {
        box.classList.add("player1");
    } else {
        box.classList.add("player2");
    }
      
    
    console.log(box.id)
    console.log(boxes.forEach((item, idx)=>{
        if (box.innerHTML == item.innerHTML) {
            console.log("index: ", idx)
        }
    }))

    play();
  });

  boxes.push(box);      // Save the box in our array
  grid.appendChild(box); // Add box to the grid container in the page
}

function play() {

    if (currentPlayer == player1) {
        currentPlayer = player2;
        return;
    }
    currentPlayer = player1;
    
}
console.log(boxes)

resetBtn.addEventListener("click", () => {

  // Clear all boxes
    boxes.forEach((box) => {
        box.innerHTML = ""; // clear all cells
        box.classList.remove("player1", "player2");
    });

    currentPlayer = player1; // reset to player 1
    gameActive = false; // stop gamee
    startBtn.disabled = false; // re-enable Start button
    startBtn.style.backgroundColor = "green";
    startBtn.innerText = "Start";

    // remove timerInterval
    clearInterval(timerInterval);
    timerInterval = null;
    seconds = 0;
    const existingTimer = document.querySelector(".timer");
    if(existingTimer) {
        existingTimer.remove();
    } 

    //remove countdown
    clearInterval(countDownInterval)
    countDownInterval = null;
    const existingCountDown = document.querySelector(".countDown");
    if(existingCountDown) {
        existingCountDown.remove();

    } 

});

startBtn.addEventListener("click", () => {

    cleanupTimers()

    if (gameActive) return;  //prevent double start if game is already running
    let countDown = 3;

    startBtn.disabled = true; // disable Start button so it can't be clicked again
    
    // Create countdown display
    const countDownDiv = document.createElement("div");
    countDownDiv.classList.add("countDown");
    countDownDiv.innerHTML = countDown;

    grid.after(countDownDiv); // place countdown below grid

    countDownInterval = setInterval(() => {

        countDown--;

        if (countDown > 0) {
            countDownDiv.innerHTML = countDown; // show countdown number
            
        } else {
            clearInterval(countDownInterval); // stop timer
            countDownDiv.innerHTML = "Go!";
            startTimer()

            setTimeout(() => {
                countDownDiv.remove();
                startBtn.disabled = false;
                gameActive = true;
                startBtn.style.backgroundColor = "red";
                startBtn.innerText = "Playing...";

            }, 1000);  
        }
    }, 1000);  
    
});

function startTimer() {

    // Stop old interval if exists
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }

    seconds = 0;

    const setTimer = document.createElement("div");
    setTimer.classList.add("timer");
    document.body.appendChild(setTimer);

    timerInterval = setInterval(() => {

        seconds++;

        // convert seconds - hrs, mins, secs
        let hrs = Math.floor(seconds / 3600);
        let mins = Math.floor((seconds % 3600) / 60);
        let secs = seconds % 60;
        
        let h = hrs < 10 ? "0" + hrs : hrs;
        let m = mins < 10 ? "0" + mins : mins;
        let s = secs < 10 ? "0" + secs : secs;
    
        setTimer.innerHTML = `🕒Time: ${h}:${m}:${s}`;
    
        // stop at 1 hour (3600 seconds)
        if (seconds >= 2) {
          clearInterval(timerInterval);
          timerInterval = null; 
          setTimer.innerHTML = `🕛Time's up ${h}:${m}:${s}!`;
          setTimer.style.color = "red";
          setTimer.classList.add("blinkText");
          
        }
    }, 1000);
}

function cleanupTimers() {
    
    // Stop timer interval if running
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }

    // Stop countdown interval if running
    if (countDownInterval) {
        clearInterval(countDownInterval);
        countDownInterval = null;
    }

    // Remove any timer div
    const existingTimer = document.querySelector(".timer");
    if (existingTimer) {
        existingTimer.remove();
    }

    // Remove any countdown div
    const existingCountDown = document.querySelector(".countDown");
    if (existingCountDown) {
        existingCountDown.remove();
    }

    // Reset seconds
    seconds = 0;

    // Reset game state
    gameActive = false;
    startBtn.disabled = false;
    startBtn.style.backgroundColor = "green";
    startBtn.innerText = "Start";

}




