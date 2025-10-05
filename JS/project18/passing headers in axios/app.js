const url = "https://icanhazdadjoke.com/";

// set the joke to para text 
let btn = document.querySelector('button');
btn.addEventListener("click", async () => {
    // call the getName fun to get a joke
    let joke = await getJokes();
    // select the para tag
    let para = document.querySelector("#joke");
    para.innerText = joke;
})


async function getJokes() {
    try {
        // to get the json format in place of html, 
        // from the axios we use headers, a header object 
        const config = { headers: { Accept: "application/json" } };
        let res = await axios.get(url, config);
        return res.data.joke;
    } catch (err) {
        return "Error is: ", err;
    }

}