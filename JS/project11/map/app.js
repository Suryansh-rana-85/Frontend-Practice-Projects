let num = [1, 2, 3, 4];
// returns array of size with undefined ele
let double = num.map( (el) => {});


let students = [{
    name: "aman",
    marks: 95,
}, {
    name: "sonal",
    marks: 99.9,
}, {
    name: "harsh",
    marks: 45,
}];

let gpa = students.map( (el) => {
    return el.marks / 10;
});