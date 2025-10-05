// CALLBACKS FOR SAVING THE DATA 

// // FUN TO SAVE ONLY ONE DATA 
// function savetoDb(data, success, failure) {
//     let internetSpeed = Math.floor(Math.random() * 10) + 1;
//     if(internetSpeed > 4) {
//         success();
//     } else {
//         failure();
//     }
// }
// savetoDb("Rana", () => {
//     console.log("success: data is saved");
// }, () => {
//     console.log("oops data not saved");
// })


// // CALL BACK HELL TO SAVE MORE THAN ONE DATA
// // IF FIRST ONE IS SAVED 
function savetoDb(data, success, failure) {
    let internetSpeed = Math.floor(Math.random() * 10) + 1;
    if (internetSpeed > 4) {
        success();
    } else {
        failure();
    }
}
savetoDb("Apna College", () => {
    console.log("success: data1 is saved");
    savetoDb("Hello World", () => {
        console.log("success2: data2 is saved");
    }, () => {
        console.log("failure2: weak connection")
    })
}, () => {
    console.log("failure: weak connection");
})

