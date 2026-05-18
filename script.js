// Dummy array
let arr = [14, 8, 2, 11, 6, 7, 10];

// 1. Arrow Function → Find Maximum
const findMax = (array) => {
    let max = array[0];

    for (let i = 1; i < array.length; i++) {
        if (array[i] > max) {
            max = array[i];
        }
    }

    return max;
};

// 2. Anonymous Function → Find Sum
const findSum = function(array) {
    let sum = 0;

    for (let i = 0; i < array.length; i++) {
        sum += array[i];
    }

    return sum;
};

// 3. Normal Function → Count Odd Numbers
function countOdd(array) {
    let count = 0;

    for (let i = 0; i < array.length; i++) {
        if (array[i] % 2 !== 0) {
            count++;
        }
    }

    return count;
}

// Output
console.log("Array:", arr);
console.log("Maximum number:", findMax(arr));
console.log("Sum of all elements:", findSum(arr));
console.log("Count of odd numbers:", countOdd(arr));