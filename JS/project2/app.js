// // IF STATEMENT
// let trafficLight = "Red";
// // Traffic lights
// // red light
// if(trafficLight === "Red") {
//     console.log("Stop");
// }
// // yellow light
// if(trafficLight === "Yellow") {
//     console.log("Slow Down");
// }
// // green light
// if(trafficLight === "Green") {
//     console.log("Go");
// }


// // ElSE-IF STATEMENT
// let marks = 33;
// // 80+ -> A+
// if(marks > 80) {
//     console.log("A+");
// }
// // 60-80 -> A
// else if(marks>60 && marks<=80) {
//     console.log("A");
// }
// // 33-60 -> B
// else if(marks>33 && marks<=66) {
//     console.log("B");
// }
// // <33 -> f
// else if(marks <= 33) {
//     console.log("F");
// }

// // ELSE 
// let age = 17;
// if(age >= 18) {
//     console.log("You can vote");
// } 
// else {
//     console.log("You cannot vote")
// }

// // PRACTISE QUESTION
// // popcorn price calculator
// let size = "S";
// // size is XL, price=250
// if(size === "XL") {
//     console.log("Price is Rs. 250");
// }
// // size is L, price=200
// else if(size === "L") {
//     console.log("Price is Rs. 200");
// }
// // size is M, price=100
// else if(size === "M") {
//     console.log("Price is Rs. 100");
// }
// // size is S, price=50
// else if(size === "S") {
//     console.log("Price is Rs. 50");
// }
// else {
//     console.log("Please buy a bucket first");
// }


// NESTED IF-ELSE
let marks = 35;
// marks is 33+
if(marks >= 33) {
    console.log("Pass");
    if(marks > 80) {
        console.log("Great, you got O")
    } else {
        console.log("Good, you got A");
    }
}
// marks less than 33
else {
    console.log("Better luck next time");
}