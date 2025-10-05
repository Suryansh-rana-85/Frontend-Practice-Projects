let url = "https://catfact.ninja/fact";

fetch(url)  // fetch returns a promise 
    .then((res) => {
        console.log(res);
        return res.json(); // res.json() turns the response into readable format 
    })
    .then((data) => {
        console.log(data);
    })

    .catch((err) => {
        console.log("ERROR IS ", err);
    })
    
// since api calls work asynchronously, javascript do not wait 
console.log("I am happy");

