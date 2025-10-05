// // Q1
// let num = 11;
// if(num % 10 == 0) {
//     console.log("good");
// }
// else {
//     console.log("bad");
// }


// // Q2
// let name = prompt("Enter your name");
// let age = prompt("Enter your age");
// alert(`${name} is ${age} years old.`);


// // Q3
// // Print months in quarter
// let months = 5;
// switch(months) {
//     case 1 : 
//         console.log("January,February,March");
//         break;
//     case 2 : 
//         console.log("April,May,June");
//         break;
//     case 3 : 
//         console.log("July,August,September");
//         break;
//     case 4 : 
//         console.log("October,November,December");
//         break;
//     default : 
//         console.log("Not a valid month");
// }


// // Q4
// // golden string
// let str = "nooopa";
// let length = str.length;
// if((str[0] == 'A' || str[0] == 'a') && length > 5) {
//     console.log("Golden string");
// } else {
//     console.log("Not a golden string");
// }


// // Q5
// // largest of 3 numbers
// let a = -6;
// let b = 1; 
// let c = 0;
// if(a > b) {
//     if(a > c) {
//         console.log(`${a} is greatest`);
//     }
//     else {    
//         console.log(`${c} is greatest`);
//     }
// } 
// else if(a > c) {
//     if(a > b) {
//         console.log(`${a} is greatest`);
//     }
//     else {
//         console.log(`${b} is greatest`);
//     }
// }
// else {
//     if(b > c) {
//         console.log(`${b} is greatest`);
//     }
//     else {
//         console.log(`${c} is greatest`);
//     }
// }


// Q6
let num1 = 321;
let num2 = 47852;
if(num1%10 == num2%10) {
    console.log("Same last digit")
} else {
    console.log("No same last digit");
}