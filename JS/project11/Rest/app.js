// function sum(...args) { // arguments
//     for(let i=0; i<args.length; i++) {
//         console.log("You gave us ",args[i]);
//     }
// }

// // ARGUMENTS - COLLECTION
// function min() {
//     console.log(arguments); // its a collection
//     console.log(arguments.length);
//     arguments.push(1);  // error
// }

// // find sum using arguments - GIVES ERROR 
// function sum1() {
//     // error, reduce works on array, 
//     // arguments is a collection
//     arguments.reduce((sum, el) => sum + el);
// }

// // TO FIX THIS 
// function sum2(...args) {
//     return args.reduce((sum, el) => sum + el);
// }

// function min(...args) {
//     return args.reduce((min, el) => {
//         if(min > el) {
//             return el;
//         } else {
//             return min;
//         }
//     });
// }

// // add message - string/ number with args 
// function min(msg, ...args) {
//     console.log(msg);
//     return args.reduce((min, el) => {
//         if (min > el) {
//             return el;
//         } else {
//             return min;
//         }
//     });
// }

