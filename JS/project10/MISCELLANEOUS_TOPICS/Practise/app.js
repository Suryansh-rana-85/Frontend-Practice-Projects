// Q1
// Write an arrow fun that returns the 
// square of a number
// const square = n => {
//     return n * n;
// }


// Q2
// Write a fun that prints "Hello World" 
// 5 times at interval of 2s each 
let id = setInterval( () => {
    console.log("Hello World"); 
}, 2000);
setTimeout( () => {
    clearInterval(id);
    console.log("Clear interval ran");
}, 10000);