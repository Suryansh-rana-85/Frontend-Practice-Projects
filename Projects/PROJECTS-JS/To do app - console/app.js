// empty array
let todo = [];

let req = prompt("Please enter your request");

while (true) {
    if (req == "quit") {
        console.log("quitting the app");
        break;
    }

    if (req == "list") {
        console.log("---------------------");
        for (let i=0; i<todo.length; i++) {
            console.log(i, todo[i]);
        }
        console.log("---------------------");
    } 
    
    else if (req == "add") {
        let task = prompt("Please enter the task you want to add");
        todo.push(task);
        console.log("task added");
    } 

    else if(req == "delete") {
        // task is deleted from the starting of the array
        let idx = parseInt(prompt("Please enter the task to delete"));
        todo.splice(idx, 1);
        console.log("task deleted");
    }

    else {
        console.log("wrong request");
    }
    req = prompt("Please enter your next request");

}