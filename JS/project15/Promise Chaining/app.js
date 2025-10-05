function saveToDb(data) {
    return new Promise((resolve, reject) => {
        let interNetSpeed = Math.floor(Math.random() * 10) + 1;
        if (interNetSpeed > 4) {
            resolve("Suceess: data was saved");
        } else {
            reject("Failure: weak connection");
        }
    });
}
saveToDb("Apna College")
    .then((result) => {
        console.log("data1 saved");
        // log the result of promise 
        console.log("result of promise is ", result);
        // save the next data 
        return saveToDb("hello World");
    })
    .then((result) => {
        console.log("data2 saved");
        console.log("result of promise is ", result);
        return saveToDb("Suryansh");
    })
    .then((result) => {
        console.log("data3 saved");
        console.log("result of promise is ", result);
    })
    .catch((error) => {
        console.log("Promise rejected");
        // log the error of promise 
        console.log("error of promise is ", result);
    });