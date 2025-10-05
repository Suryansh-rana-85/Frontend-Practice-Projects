// Accessing data from JSON

let jsonRes = '{"fact":"Cats see six times better in the dark and at night than humans.","length":63}';
// to parse a String into JS object
// use - JSON.parse()
let validRes = JSON.parse(jsonRes);
console.log(validRes);

// to parse a JS obj into JSON
// use - JSON.stringify()
console.log(JSON.stringify(validRes));

// to directly get the fact 
console.log(validRes.fact);


// let student = {
//     name: "harsh",
//     marks: 98,
// };