// PRINT THE COLLEGES OF A COUNTRY 
let url = "http://universities.hipolabs.com/search?name=";

// select the search button
let btn = document.querySelector('button');

// click search the button to get the colleges list
btn.addEventListener("click", async () => {
    let country = document.querySelector("input").value;
    // pass country as arg in the fun
    // it returns an array of colleges of that country 
    let colArr = await getColleges(country);
    // call another fun india
    showColleges(colArr);
});

// prints the colleges
function showColleges(colArr) {
    // add the colleges as list items in list 
    let list = document.querySelector("#list");
    // empty the list when fun called 
    list.innerText = "";
    for (let col of colArr) {
        let li = document.createElement('li');
        li.innerText = col.name;
        // append the li element into list 
        list.appendChild(li);
    }
}

async function getColleges(country) {
    try {
        let res = await axios.get(url + country);
        console.log(res);
        // returns array of colleges 
        return res.data;
    } catch (err) {
        console.log("Error: ", err);
        return [];
    }
}