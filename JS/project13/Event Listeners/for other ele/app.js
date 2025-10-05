
// EVENT LISTENER FOR OTHER ELE

let para = document.querySelector('p');
para.addEventListener("click", function () {
    console.log("para is clicked");
})

let box = document.querySelector(".box");
box.addEventListener("mouseenter", function () {
    console.log("Mouse hovered on this box");
});