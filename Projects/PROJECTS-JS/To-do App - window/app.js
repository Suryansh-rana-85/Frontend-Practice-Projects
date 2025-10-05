let inp = document.querySelector('input');
let btn = document.querySelector('button');
let ul = document.querySelector('ul');

btn.addEventListener("click", function () {
    // new li created to add the task
    let item = document.createElement('li');
    item.innerText = inp.value;
    
    // here we have delete button placed after every task
    let delBtn = document.createElement('button');
    delBtn.classList.add("delete")
    delBtn.innerText = "Delete";

    // append delete btn into item
    item.appendChild(delBtn);
    // append item into ul
    ul.appendChild(item);
    // after adding task clear input button
    inp.value = "";
});

// Delegation - uses event bubbling 
ul.addEventListener("click", function (event) {
    // if we click on delBtn - delete the parent item
    if (event.target.nodeName == "BUTTON") {
        let listItem = event.target;
        listItem.parentElement.remove();
        console.log("deleted");
    }
})

