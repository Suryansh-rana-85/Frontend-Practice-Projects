// // Q1
// // Check if all numbers in array
// // are multiples of 10 or not
// let arr = [100, 50, 10, 20, 30, 40, 50];
// let ans = arr.every((el) => el % 10 == 0);
// console.log(ans);


// // Q2
// // Fun to find the min no in array
// let arr = [-1, 4, 2, 5, 6, 7, 2, 8, 9, 0];
// let min = arr.reduce((min, el) => {
//     if(min < el) {
//         return min;
//     } else {
//         return el;
//     }
// });
// console.log(min);


// SHEET QUESTION

// // Q1
// // square and sum the array ele using arrow fun
// // then find the avg of the array
// let arr = [1, 4, 7, 9, 2, 3,];

// // square of the arr
// const sqaure = arr.map((el) => {
//     return el * el;
// });
// console.log(sqaure);

// // sum of the arr
// const sum = arr.reduce((sum, el) => sum + el);
// console.log(sum);

// // avg of the arr
// const avg = sum / arr.length;
// console.log(avg);


// // Q2
// // new array's each ele += array ele += 5
// let arr = [1, 2, 3, 4, 5];
// let newArr = arr.map((el) => {
//     return el+5;
// })
// console.log(newArr);



// // Q3
// // new array ele has uppercase words of the
// // original array
// let arr = ["sonal", "simran", "ria", "vanshika"];
// let newArr = arr.map((el) => {
//     return el.toUpperCase();
// });
// console.log(newArr);


// Q4
// doubleAndReturnArgs: Takes an array + extra args, 
// returns a new array with array original values + doubled extra args.
let arr = [1, 2, 3, 4];
function doubleAndReturnArgs(arr, ...args) {
    // store the double values in args
    const doubledArgs = args.map((arg) => arg * 2);
    // returns the arr in a sorted manner
    return [...arr, ...doubledArgs];
}


// // Q5
// // mergeObjects fun contains all the
// // keys and values of obj1 and obj2
// let obj1 = {
//     name1: "harsh",
//     age1: 22,
// };
// let obj2 = {
//     name: "sonal",
//     age: 26,
// };
// let mergeObjects =  {...obj1,...obj2};
