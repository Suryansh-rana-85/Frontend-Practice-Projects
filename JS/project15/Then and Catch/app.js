function saveToDb(data) {
    return new Promise((resolve, reject) => {
        let interNetSpeed = Math.floor(Math.random() * 10) + 1;
        if (interNetSpeed > 4) {
            // result
            resolve("Suceess: data was saved");
        } else {
            // error
            reject("Failure: weak connection");
        }
    });
}


// then and catch methods for promise object
saveToDb("Apna College")
    // if data saved 
    .then(() => {   // if promise resolved do the next work
        console.log("Promise was resolved");
    })
    // if data not saved 
    .catch(() => {  // if promise rejected catch the error
        console.log("Promise rejected");
    });

