let max = prompt("Enter the maximum number");
// a random number is generated within the range of 'max'
let random = Math.floor(Math.random() * max) + 1;

let guess = prompt("Guess a number");

while(true) {
    if(guess == "quit") {
        console.log("User quits");
        break;
    }

    if(guess == random) {
        console.log("You are correct, Congrats!, the random number is " + random);
        break;
    }
    else if(guess < random) {
        guess = prompt("hint: Your guess is too small, please try again");
    } else {
        guess = prompt("hint: Your guess is too large, please try again");
    }
}