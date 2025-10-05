let arr = [1, 2, 3, 4, 5, 6, 7, 8, 8, 9, 9];
let finalVal = arr.reduce((res, el) => {
    console.log(res + el);
    return (res + el);
});
console.log(`final value is ${finalVal}`);