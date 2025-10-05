// // GET ELE BY CLASS NAME 
// let smallImages = document.getElementsByClassName("oldImg");
// for(let i=0; i<smallImages.length; i++) {
//     // console.dir(smallImages[i].src);
//     smallImages[i].src = "assets/spiderman_img.png";
//     console.log(`value of ${i} is changed`);
// }

// // GET ELE MY TAG NAME
// document.getElementsByTagName("p")[1].innerText = "abc";


// // // QUERY SELECTOR
// // console.dir(document.querySelector("p"));
// // console.dir(document.querySelector("#description"));
// // console.dir(document.querySelector(".oldImg"));

// // console.log(document.querySelectorAll("div a"));


// // change the color of anchor tags of 
// // Publication Info to yellow 
let links = document.querySelectorAll(".box a");
// loops to set the styles
for(let i=0; i<links.length; i++) {
    links[i].style.color = "yellow";
}
