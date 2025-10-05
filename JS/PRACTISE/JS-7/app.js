// Q1
// arrow fun accepts number array and return the 
// avg of those numbers
const avg = (arr) => {
    let sum = 0;
    for(let number of arr) {
        sum += number;
    } 
    return sum / arr.length;
};
let arr = [1, 2, 3];
console.log(avg(arr));


// Q2
// arrow fun takes single number as input 
// tells whether it is even or odd
const evenOdd = n => {
    let x = (n % 2 == 0);
    if(x == true) {
        console.log("Even");
    } else {
        console.log("Odd");
    }
};