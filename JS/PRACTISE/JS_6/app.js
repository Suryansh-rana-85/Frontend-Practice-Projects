// // Qs1 
// elements larger than a number num
// function largerElements(arr, num) {
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > num) {
//             console.log(arr[i]);
//         }
//         else if(arr[i] == num) {
//             continue;
//         }
//         else {
//             console.log("This is the largest number");
//         }
//     }
// }



// Qs2
// function to get String with all unique elements
// let extractUnique = function(str) {
//     let ans = "";
//     for(let i=0; i<str.length; i++) {
//         // track the curr character
//         let currChar = str.charAt(i);
//         if(ans.indexOf(currChar) == -1) {
//             ans += currChar;
//         }
//     }
//     return ans;
// }
// let str= "abcdabcdefgggh";



// Qs3
// longest country name 
// let longestCountry = function(list) {
//     let max = null;
//     let maxLen = -1;
//     for(let i=0; i<list.length; i++) {
//         let len = list[i].length;
//         if(maxLen < len) {
//             maxLen = len;
//             max = list[i];
//         }
//     }
//     return max;
// }
// let country = ["Australia", "Germany", "United States of America"];
// longestCountry(country);



// Qs4
// count the number of vowels in a string arg
// let str = "amaira";
// let countVowels = function (s) {
//     let count = 0;
//     for (let i = 0; i < s.length; i++) {        
//         let ch = s.charAt(i);
//         if (ch == 'a' || ch == 'e' ||
//             ch == 'i' || ch == 'o' || ch == 'u'
//         ) {
//             count++;
//         }
//     }
//     return count;
// }



// Qs5
// generate random number within a range(start, end)
let start = 100;
let end = 200;
let random = function(start, end) {
    let diff = end - start;
    return Math.floor(Math.random() * diff) + start;
}