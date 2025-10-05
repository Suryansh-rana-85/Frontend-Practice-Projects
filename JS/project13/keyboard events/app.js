// let btn = document.querySelector('button');
// // MOUSE POINTERS
// btn.addEventListener("click", function (event) {
//     console.log(event);
//     console.log("Button clicked");
// });
// btn.addEventListener("dblclick", function (event) {
//     console.log(event);
//     console.log("Button clicked");
// })

// KEYBOARD POINTERS
let inp = document.querySelector('input');
//keydown
inp.addEventListener("keydown", function(event) {
    console.log("code is ",event.code);
    console.log("key is ",event.key);
    console.log("Key was pressed");
});


// keyup
inp.addEventListener("keyup", function(event) {
    console.log("code is ",event.code);
    console.log("key is ", event.key);
    console.log("Key was released");
})

