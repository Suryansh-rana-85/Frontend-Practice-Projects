let inp = document.querySelector('input');

inp.addEventListener("keydown", function (event) {
    // Arrow up, Arrow down, Arrow right, Arrow left
    if (event.code == "ArrowUp") {
        console.log("Character moves forward");
    } else if (event.code == "ArrowDown") {
        console.log("Character moves backward");
    } else if (event.code == "ArrowRight") {
        console.log("Character moves right");
    } else if (event.code == "ArrowLeft") {
        console.log("Character moves left");
    }
});