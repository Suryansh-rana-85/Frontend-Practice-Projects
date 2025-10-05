// // on clicking the button, pop an alert with "Hello" msg
// let btn = document.querySelector('button');
// btn.onclick = function sayHello() {
//     alert("Hello");
// }

// on clicking mulitiple buttons, pop an alert with "Hello dear"
let btns = document.querySelectorAll('button');
for(let btn of btns) {
    // on hovering on the buttons, 
    // log the msg - "u entered the button"
    btn.onmouseenter = function() {
        console.log("You entered a button");
    }
    btn.onclick = sayHello;
}
function sayHello() {
    alert("Hello Dear");
}
