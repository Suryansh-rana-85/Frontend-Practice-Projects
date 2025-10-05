// PROMISE FUN
function savetoDb(data) {
    return new Promise((resolve, reject) => {
        let internetSpeed = Math.floor(Math.random() * 10) + 1;
        if (internetSpeed > 4) {
            resolve("Hurray!!!");
        } else {
            reject("OOPS!! Fish");
        }
    });
}

// // SINGLE THEN AND CATCH FOR PROMISE FUN
// let ans = savetoDb("Sonal"); // returns a promise obj
// ans
//     .then(() => {
//         console.log("Promise resolved");
//         // next data to be saved
//         savetoDb("Harsh")
//             .then(() => {
//                 console.log("Promise2 resolved");
//             });
//     })

//     .catch(() => {
//         console.log("Promise rejected")
//     });


// // PROMISE CHAINING 
// savetoDb("Apna College")
//     .then(() => {
//         console.log("Data1 was saved");
//         return savetoDb("Montfort");
//     })
//     .then(() => {
//         console.log("Data2 was saved");
//         return savetoDb("Bennett");
//     })
//     .then(() => {
//         console.log("Successfully saved all the three data");
//     })

//     .catch(() => {
//         console.log("Request not accepted");
//     })


// RESULTS AND ERRORS
savetoDb("Apna College")
    .then((result) => {
        console.log("Data1 successfully saved");
        console.log("Result is: ", result);
        return savetoDb("Viraj");
    })
    .then((result) => {
        console.log("Data2 successfully saved");
        console.log("Result is: ", result);
        return savetoDb("Neelam");
    })
    .then((result) => {
        console.log("Data3 successfully saved");
        console.log("Result is: ", result)
    })

    .catch((error) => {
        console.log("Promise rejected");
        console.log("Error is: ", error);
    })