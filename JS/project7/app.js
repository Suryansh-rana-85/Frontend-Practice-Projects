// // for loop
// for(let i=1; i<=5; i++) {
//     console.log(i);
// }

// // Print all odd numbers from 1 to 15
// for(let i=1; i<=15; i++) {
//     if(i % 2 != 0) {
//         console.log(i);
//     }
// }

// Print all even numbers from 2 to 10
// for(let i=2; i<=10; i=i+2) {
//     console.log(i);
// }


// // Print the multiplication table of 5
// for (let i = 1; i <= 10; i++) {
//     let res = 5 * i;
//     console.log(`5 * ${i} = ${5 * i}`);
// }

// // Print the multiplication table of n by taking the input as n
// let n = prompt("Enter your number");
// let num = parseInt(n);
// for(let i=num; i<num*10; i=i+num) {
//     console.log(i);
// }

// // NESTED LOOPS
// for(let i=1; i<=3; i++) {
//     console.log(`Outer Loop ${i}`);
//     for(let j=1; j<=3; j++) {
//         console.log(j);
//     }
// }


// // BREAK IN LOOPS 
// let i = 1;
// while(i <= 5) {
//     if(i == 3) {
//         console.log("You entered 3");
//         break;
//     }
//     console.log(i);
//     i++;
// }


// let fruits = ["mango", "apple", "banana", "litchi", "ornage"];
// for(let i=0; i<fruits.length; i++) {
//     console.log(i, fruits[i]);
// }


// // loops with nested Arrays
// let heroes = [["ironman", "spiderman", "thor"], ["superman", "wonder woman", "batman"]];
// for (let i = 0; i < heroes.length; i++) {
//     console.log(`inner loop ${i}`);
//     for (let j = 0; j < heroes[i].length; j++) {
//         console.log(heroes[i][j]);
//     }
// }


// // For Of Loop
// let fruits = ["mango", "apple", "banana", "litchi", "ornage"];
// for(let fruit of fruits) {
//     console.log(fruit);
// }


// Nested For Of Loop
let heroes = [["ironman", "spiderman", "thor"], ["superman", "wonder woman", "batman"]];
for(let list of heroes) {
    console.log("inner loop", list);
    for(let hero of list) {
        console.log(hero);
    }
}