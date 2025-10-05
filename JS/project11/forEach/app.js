// arr = [1, 2, 3, 4, 5];

// let print = function (el) {
//     console.log(el);
// };
// arr.forEach(print);

// fun definiton inside for each
// arr.forEach(function(el) {
//     console.log(el);
// });

// arrow fun uses for each 
// arr.forEach((el) => {
//     console.log(el);
// });





// Array of objects 
let arr = [{
    name: "sonal",
    marks: 99,
}, {
    name: "harshu",
    marks: 79,
}, {
    name: "aman",
    marks: 89,
}];
arr.forEach((student) => {
    console.log(student.marks);
});