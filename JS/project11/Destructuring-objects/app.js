// const student  = {
//     name: "karan",
//     age: 14,
//     class: 9,
//     subjects: ["hindi", "english", "maths", "science"],
//     username: "karan@123",
//     password: "abcd",
// };

// // accessing individual keys of student object
// // city is a default value
// let {username: name, password: secret, city = "Mumbai"} = student;



const student  = {
    name: "karan",
    age: 14,
    class: 9,
    subjects: ["hindi", "english", "maths", "science"],
    username: "karan@123",
    password: "abcd",
    city: "Pune",
};

// accessing individual keys of student object
// city is a default value, will print pune
// if city was not there in student, then mumbai is printed
let {username: name, password: secret, city = "Mumbai"} = student;