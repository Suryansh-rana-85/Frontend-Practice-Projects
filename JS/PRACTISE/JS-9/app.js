// Q1
// create a new input and  button using js only
// text = click me 
let button = document.createElement('button');
let input = document.createElement('input');
button.innerText = "Click me";

document.querySelector('body').append(button);
document.querySelector('body').append(input);


// Q2
// Change placeHolder value of input to "username"
input.setAttribute('placeholder', "username");
// change the id of button to "btn"
button.setAttribute('id', "btn");


// Q3
// change button color to blue
// text color to white 
let btn = document.querySelector("#btn");
btn.classList.add("button");


// Q4
// create h1, set text = "DOM Practise", underlined
let heading = document.createElement('h1');
heading.innerText = "DOM Practise";
document.querySelector('body').append(heading);
heading.classList.add("styleHeading");


// Q5
// create p tag, text = “Apna College Delta Practice”
// set Delta to bold
let para = document.createElement('p');
para.innerText = "Apna College Delta Practice";
para.innerHTML = "Apna College <b>Delta</b> Practice";
document.querySelector('body').append(para);
