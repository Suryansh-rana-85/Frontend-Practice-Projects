let gameSeq = [];
let userSeq = [];

// array for btn color 
let btns = ["yellow", "red", "purple", "green"];

// tells game started or not 
let started = false;
let level = 0;

// h2 tag changes every time button is pressed
let h2 = document.querySelector('h2');

// 1st Step - key pressed from keyboard
document.addEventListener("keypress", function () {
    if (started == false) {
        console.log("Game started");
        started = true;
    }
    // call levelUp fun
    levelUp();
});

// flash the button after level is incremented 
// just add white color to btn
function gameFlash(btn) {
    // add class(flash) to btn 
    // for white color bgc=white is added in css
    btn.classList.add("flash");

    // time out fun for btn 
    // remove flash class to bring the original color back
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
}

// userFlash fun
// add green color to btn
function userFlash(btn) {
    // add class(flash) to btn 
    // for green color bgc=green is added in css
    btn.classList.add("userflash");

    // time out fun for btn 
    // remove flash class to bring the original color back
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);
}

// Level Up
function levelUp() {
    // reset userSeq array 
    // user will click the btns from starting every time new 
    // btn is flashed 
    userSeq = [];
    // increment level
    level++;
    // update the level in h2 tag
    h2.innerText = `Level ${level}`;

    // Choose a random button 
    let randIdx = Math.floor(Math.random() * 3);
    // choose a random color from the btns array 
    // this helps for building the class for choosing 
    // the button
    let randColor = btns[randIdx];
    // choose the random button by building
    // the class of randBtn 
    let randBtn = document.querySelector(`.${randColor}`);

    // push the color into gameSeq array
    gameSeq.push(randColor);
    console.log(gameSeq);

    // flash the button - call the gameFlash fun for it 
    gameFlash(randBtn);
}

// check if userSeq and gameSeq have same values at last index
function checkAns(idx) {
    // same value 
    if (userSeq[idx] === gameSeq[idx]) {
        // if we are at last index of both the arrys
        if (userSeq.length === gameSeq.length) {
            // call level up fun with a delay
            setTimeout(levelUp, 1000);
        }
    }
    // different value - start over
    else {
        h2.innerHTML = `Game Over! Your score was <b>${level}<b><br>Press any key to start.`;
        // when made a wrong move turn the window to red 
        document.querySelector('body').style.backgroundColor = "red";
        // again turn the screen to white after a delay
        setTimeout(function () {
            document.querySelector('body').style.backgroundColor = "white";
        }, 150)
        // when we make a wrong move - reset the game
        // call the reset fun
        reset();
    }
}

// when user presses the btn
function btnPress() {
    // flash the btn that is clicked 
    let btn = this;
    userFlash(btn);

    // add the color in userSeq array
    // means-add the id into userSeq array, id is color
    userColor = btn.getAttribute('id');
    userSeq.push(userColor);

    // call checkAns fun
    checkAns(userSeq.length - 1);
}

// build an array of buttons
let allBtns = document.querySelectorAll('.btn');
// iterate allBtns array
for (let btn of allBtns) {
    // call btnPress fun when button clicked
    btn.addEventListener("click", btnPress);
}

function reset() {
    // reset all the values 
    started = false;
    userSeq = [];
    gameSeq = [];
    level = 0;

}