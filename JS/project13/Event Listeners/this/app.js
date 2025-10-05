// This in event listener
let btn = document.querySelector('button');

btn.addEventListener("click", function () {
    console.dir(this.innerText);
    this.style.backgroundColor = "grey";
});

// use of this in multiple objects/ elements
let h1 = document.querySelector('h1');
let h3 = document.querySelector('h3');
let p = document.querySelector('p');

function changeColor() {
    console.log(this.innerText);
    this.style.backgroundColor = "blue";
}

h1.addEventListener("click", changeColor);
h3.addEventListener("click", changeColor);
p.addEventListener("click", changeColor);