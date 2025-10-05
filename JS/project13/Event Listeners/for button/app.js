// EVENT LISTENER FOR BUTTONS
let btns = document.querySelectorAll('button');
for (let btn of btns) {
    // btn.addEventListener("click", sayHello);
    btn.addEventListener("dblclick", function () {
        console.log("You double clicked me");
    });
}
function sayHello() {
    console.log("Button is clicked");
}