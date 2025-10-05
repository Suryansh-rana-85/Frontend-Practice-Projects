// // Q1
// let arr = [1, 2, 3, 4, 5, 6, 2, 3];
// let num = 2;
// for(let i=0; i<arr.length; i++) {
//     if(arr[i] == num) {
//         arr.splice(i, 1);
//     }
// }
// console.log(arr);


// // Q2  -  count of digits 
// let number = 287152;
// let count = 0;
// let copy = number;
// while(copy > 0) {
//     count++;
//     copy = Math.floor(copy/10);
// }
// console.log(count);


// // Q3  -  sum of digits
// let number = 287152;
// let sum = 0;
// let copy = number;
// while(copy > 0) {
//     let digit = copy % 10;
//     sum += digit;
//     copy = Math.floor(copy/10);
// }
// console.log(sum);


// // Q4  -  factorial of a number 
// let num = 0;
// let fact = 1;
// for(let i=1; i<=num; i++) {
//     fact *= i;
// }
// console.log(fact);


// Q5  -  largest no. in array of +ve integers
let arr = [34, 67, 35, 21, 99, 100];
let largest = arr[0];
for(let i=1; i<arr.length; i++) {
    if(largest < arr[i]) {
        largest = arr[i];
    }
}
console.log("Largest among all is " + largest);