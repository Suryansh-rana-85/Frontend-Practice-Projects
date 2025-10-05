let arr = [1, 2, 3, 2, 5, 7, 9, 8, 11, 13, 12];

let ans = arr.filter((el) => {
    return el % 2 != 0;  // even -> false, odd -> true
});