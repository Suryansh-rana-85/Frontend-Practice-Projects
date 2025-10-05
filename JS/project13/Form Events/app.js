let form = document.querySelector('form');

// form.addEventListener("submit", function(event) {
//     event.preventDefault();
//     alert("form was submitted");

// });

// Extracting form data
form.addEventListener("submit", function (event) {
    event.preventDefault();

    // let inp = document.querySelector('input');
    // console.dir(inp);
    // console.log(inp.value);

    let user = document.querySelector("#user");
    console.log(user.value);
    // let pass = document.querySelector("#pass");
    // console.log(pass.value);
    // alert(`Hi ${user.value} your password is ${pass.value}`);

    console.dir(form);
    // username
    console.log(this.elements[0].value);
    // passoword
    console.log(this.elements[1].value);


})