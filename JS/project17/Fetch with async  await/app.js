let url = "https://catfact.ninja/fact";

// method chanining used here 
async function getFacts() {
    try {
        // api call 1
        let res1 = await fetch(url);
        let data1 = await res1.json();
        console.log(data1.fact);

        // api call 2
        let res2 = await fetch(url);
        let data2 = await res2.json();
        console.log(data2.fact);

    } catch (e) {
        console.log("Error is -> ", e);
    }
    console.log("Bye");
}