// // ARROW FUNCTIONS
// const sum = (a, b) => {
//     console.log(a + b);
// };
// parenthesis not needed when a single value 
// is in the js
// const cube = n => {
//     console.log(n*n*n);
// };
// const pow = (x, n) => {
//     console.log(x**n);
// };
// const hello = () => {
//     console.log("Hello world");
// };


// // IMPLICIT RETURN IN  ARROW FUNCTIONS
// const sums = (a, b) => (a+b);
// const cube = n => n * n * n;


// // SET TIMEOUT FUNCTION
// console.log("Hi there");
// setTimeout(() => {
//     console.log("Apna College");
// }, 4000);
// console.log("Welcome to");


// // SET INTERVAL FUNCTION
// setInterval( () => {
//     console.log("hello world");
// }, 2000);
// // to stop the set interval 
// let id = setInterval( () => {
//     console.log("stop interval");
// }, 3000);
// // clearInterval(id);  // to stop interval


// This with Arrow functions
const student = {
    name: "aman",
    age: 24,
    marks: "A+",
    prop: this, // global scope

    // normal function uses-this
    getName: function () {
        console.log(this);
        return this.name;
    },
    // arrow function uses-this 
    getMarks: () => {
        console.log(this);  // parent's scope = window for this function  
        return this.marks;  // no get.fmarks fun in window obj
    },

    // arrow setTimeout fun uses this 
    getInfo1: function () {
        setTimeout(() => {  // setTimeout is called by window obj, so window obj is printed 
            console.log(this);  // student
        }, 2000);
    },
    // normal setTimeout fun uses this 
    getInfo2: function () {
        setTimeout(function () { // setTimeout is not parent of this, this act as a callback for setTimeout 
            console.log(this);  // window
        }, 3000);
    }

}

