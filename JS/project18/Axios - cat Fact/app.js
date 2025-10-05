// on clicking the btn we get a fact in para
let btn = document.querySelector('button');
btn.addEventListener("click", async () => {
    let fact = await getFacts();
    let para = document.querySelector("#result");
    para.innerText = fact;
})

let url = "https://catfact.ninja/fact";

async function getFacts() {
    try {
        // axios returns a promise obj
        // better than fetch, as in fetch we had to
        // parse the String into JS object
        let res1 = await axios.get(url);
        return res1.data.fact;
    } catch (e) {
        console.log("Error is -> ", e);
        return "No Fact Found";
    }
}