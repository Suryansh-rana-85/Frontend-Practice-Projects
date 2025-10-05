// function hello() {
//     console.log("Hello");
// }
// calling the function
// hello();




// // FUN WITH ARGUMENTS

// 1.
// function printName(name, age) {
//     console.log(`${name}'s age is ${age}`);
// }
// printName("harsh", 22);

// 2.
// function sum(a, b) {
//     console.log(`Sum is ${a+b}`);
// }
// sum(12, 4);




// // RETURN STATEMENT

// 1.
// function sum(a,b) {
//     return (a + b);
// }
// console.log(sum(3, 6));

// 2.
// function isAdult(age) {
//     if(age >= 18) {
//         return "adult";
//     } else {
//         return "not adult";
//     }
// }
// console.log(isAdult(22));



// SCOPE 

// FUNCTION SCOPE
// function calSum(a, b) {
//     let sum =  a + b;
//     console.log(sum);   // function scope 
// }
// calSum(3, 2);

// GLOBAL SCOPE 
// let sum = 54;   // global scope 
// function calSum(a, b) {
//     console.log(sum);
// }

// BLOCK SCOPE 
// {
//     let a = 10;
// }
// console.log(a);  // error generated 

// // LEXICAL SCOPE 
function outerFun() {

    let a = 10;
    let b = 5;
    function innerFun() {
        console.log(a);
        console.log(b);
    }
    // innerFun();

    // // hoisting 
    // let a = 10;
    // let b = 5;
    // innerFun();
}
outerFun();
// innerFun();  // this will give an error




// FUNCTION EXPRESSIONS - fun are called by the name of 
// variables not the name of functions

// // 1.
// let sum = function(a, b) {
//     return a + b;
// } 
// // calling the fun
// sum(2, 5);

// // 2.
// // we can change/ update the value of the functions
// let greet = function() {
//     return "namaste";
// }
// // calling the fun
// greet();





// HIGHER ORDERED FUNCTIONS: 

// // 1. TAKES ONE OR MORE FUN AS ARGUMENTS
// function multipleGreet(func, count) {  // higher order fun
//     for (let i = 1; i <= count; i++) {
//         func();
//     }
// }
// let greet = function () {
//     console.log("namaste");
// }
// console.log(multipleGreet(greet, 5));

// // 2. CAN RETURN A FUNCTION
// let oddOrEvenTest = function (request) {
//     if (request == "odd") {
//         let odd = function(n) {
//             console.log(!(n % 2 == 0));
//         }
//         return odd;
//     }
//     else if (request == "even") {
//         let even = function(n) {
//             console.log(n % 2 == 0);
//         }
//         return even;
//     }
//     else {
//         console.log("Wrong request");
//     }
// }




// // METHODS - WHEN FUNCTIONS ACTS AS OBJECTS

// const calculator = {
//     num : 55,
//     // key : value pair 
//     add : function(a,b) {
//         return a + b;
//     },
//     subtract : function(a,b) {
//         return a - b;
//     },
//     multiply : function(a,b) {
//         return a * b;
//     }
// };





// SHORTHAND FOR THE ABOVE METHOD 
// const calculator = {    // object literal
//     // key, value pair 
//     add(a, b) {
//         return a + b;
//     },

//     sub(a, b) {
//         return a - b;
//     },

//     multiplyf(a, b) {
//         return a * b;
//     }
// }
// // call the method 
// calculator.add(55, 55);
