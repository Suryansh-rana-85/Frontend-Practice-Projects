let arr = [1, 4, 2, 5, 6, 7, 2, 8, 9];

// // finding max without reduce method
// let max = -1;
// for(let i=0; i<arr.length; i++) {
//     if(arr[i] > max) {
//         max = arr[i];
//     }
// }
// console.log(max);

// finding max ele using reduce method
let max = arr.reduce((max, el) => {
    // return Math.max(max, el);
    if(max > el) {
        return max;
    } else {
        return el;
    }
});
console.log(max);
