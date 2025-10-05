// let months = ["january", "july", "march", "august"];
// console.log(months);
// months.shift();
// months.shift();
// months.unshift("june");
// months.unshift("july");
// //  ['july', 'june', 'march', 'august']
// console.log(months);

// array methods practise

// //Q1
// let months = ["january", "july", "march", "august"];
// console.log(months);
// months.splice(0, 2, "july", "june");
// console.log(months);

// // Q2
// let temp = ["c", "c++", "html", "javascript", "python", "java", "c#", "sql"];
// console.log(temp.reverse().indexOf("javascript"));


// JS PART 3

// Q1
let num = [7, 9, 0, -2, 3, 4, 5];
console.log(num.slice(0,4));
// Q2
console.log(num.slice(-3));
// Q3
let str1 = "";
console.log(str1.length == 0);  // empty string
// Q4
let str2 = "RamASitaLakshman";
console.log(str2[3] == str2[3].toLowerCase());  // check for lower case of character
// Q5
let test = "    test    ";
console.log(test.trim());
// Q6
let arr = ['Ram', 'Lakshman', 'Bharat', 'Shatrughan'];
console.log(arr.includes("Hanuman"));