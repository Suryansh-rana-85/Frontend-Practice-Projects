// ASYNC FUN
async function greet() {   // returns promise obj   
    throw "404 not found";   // if rejected     
    return "Hello World";  // if resolved
}

// call the fun
greet()
    .then((result) => {
        console.log("Successfully resolved");
        console.log("The res is: ", result);
        return greet();
    })
    .then((res) => {
        console.log("Successfully resolved 2");
        console.log("The res is: ", res);
    })

    .catch((err) => {
        console.log("Error caught");
        console.log("Error is: ", err);
    })