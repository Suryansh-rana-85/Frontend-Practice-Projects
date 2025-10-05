// FAVORITE MOVIE

// const favMovie = "Avatar";
// let guess = prompt("Enter the name of a  movie.")
// while((favMovie != guess) && (guess != "quit")) {
//     guess = prompt("Please, enter the movie name again");
// } 
// if(guess == favMovie) {
//     console.log("Congratulations!, your guess is correct.")
// }
// else {
//     console.log("quit");
// }



// SAME CODE BUT USING BREAK 
const favMovie = "Avatar";
let guess = prompt("Enter the name of a  movie.")
while((favMovie != guess)) {
    if(guess == "quit") {
        console.log("You Quit");
        break;
    }
    guess = prompt("Please, enter the movie name again");
} 
if(guess == favMovie) {
    console.log("Congratulations!, your guess is correct.")
}