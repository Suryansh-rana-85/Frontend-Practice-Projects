
let h1 = document.querySelector('h1');

function changeColor(color, delay) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // generate a random number between 1 to 5
            let num = Math.floor(Math.random() * 5) + 1;
            if (num > 3) {
                reject("promise rejected");
            }
            h1.style.color = color;
            console.log(`color changed to ${color}`);
            resolve("color changed!");
        }, delay);
    });
}
// func is made compact, before this we used 
// callbacks and promises for it 
async function demo() {
    try {
        await changeColor("red", 1000);
        await changeColor("orange", 1000);
        await changeColor("green", 1000);
        await changeColor("blue", 1000);

    }
    catch(err) {
        console.log("error caught");
        console.log(err);
    }
    
    let a = 5;
    console.log(a);
    console.log(a) + 3;
}
