let url = "http://universities.hipolabs.com/search?name=india";

// on button click 
let btn = document.querySelector("button");
btn.addEventListener("click", async () => {
    // call the getColleges fun
    let colleges = await getColleges();
    // print it - call the showColleges fun
    showColleges(colleges);
})

// Get the colleges list 
async function getColleges() {
    try {
        let res = await axios.get(url);
        return res.data;    // return the array of colleges
    } catch (err) {
        return ("Error is: ", err);
    }
}

// prints the colleges on the screen
function showColleges(colleges) {
    // select the input button
    let inp = document.querySelector('input');
    //  select the ul 
    let ul = document.querySelector("#list");
    // clear any previous list items
    ul.innerHTML = "";

    // flag to track if any valid college is found
    let isMatchFound = false;

    for (col of colleges) {
        // if state is not null and col matches to the entered state
        if (col["state-province"] &&
            col["state-province"].toLowerCase() == inp.value.toLowerCase()) {
            // create the li element
            let li = document.createElement('li');
            // set li to college name 
            li.innerText = col.name;
            // append li to ul
            ul.appendChild(li);
            isMatchFound = true;
        }
    }
    // if no matches found, show the warning
    let para = document.querySelector('p');
    if (!isMatchFound) {
        para.innerHTML = "<b>Warning</b> - Please enter a valid state.";
    } else {
        para.innerHTML = ""; // clear any previous warnings
    }
    // reset the input every time fun is called
    inp.value = "";

}

