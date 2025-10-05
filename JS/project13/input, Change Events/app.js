// let inp = document.querySelector('input');
// inp.addEventListener("submit", function (event) {
//     event.preventDefault();
// })


// let user = document.querySelector('#user');
// // change
// user.addEventListener("change", function () {
//     console.log("change event");
//     console.log("final value is ", this.value);
// });
// // input
// user.addEventListener("input", function () {
//     console.log("input event");
//     console.log("final value is ", this.value);
// });

// let pass = document.querySelector('#pass');


// TEXT EDITOR
let inp = document.querySelector('input');
let para = document.querySelector('p');

inp.addEventListener("input", function() {
    console.log(inp.value);
    para.innerText = inp.value;
});