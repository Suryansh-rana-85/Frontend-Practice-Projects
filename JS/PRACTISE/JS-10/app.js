// MOUSEOUT EVENT
// let btn = document.querySelector('button');
// btn.addEventListener("mouseout", function() {
//     console.log("Mouse out");
// });


// KEYPRESS EVENT
// let inp = document.querySelector("#inp");
// inp.addEventListener("keypress", function() {
//     console.log("key is pressed");
// })


// // SCROLL EVENT
// let para = document.querySelector('p');
// para.addEventListener("scrollend", function() {
//     console.log("scrolled till the end of the para");
// })


// // LOAD EVENT
// let body = document.querySelector('body');
// body.addEventListener("onload", function() {
//     console.dir("Page is fully loaded");
// })


// // create button using js
// let btn = document.createElement('button');
// btn.innerText = "Click me!";
// // append into body
// document.querySelector('body').append(btn);
// // change its color to green when clicked
// btn.addEventListener("click", function() {
//     btn.style.backgroundColor = "green";
// })


let inp = document.querySelector('input');
let h2 = document.querySelector('h2');
inp.addEventListener("input", function () {
    let filteredValue = inp.value.replace(/[^a-zA-Z ]/g, "");  // remove everything except letters and spaces
    h2.innerText = filteredValue;
});
