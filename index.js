function calculateDifference(num1, num2) {
    return num1 - num2;
}

function isOdd(num) {
    return num % 2 !== 0;
}

function findMin(arr) {
    return Math.min(...arr);
}

function filterEvenNumbers(arr) {
    return arr.filter(num => num % 2 === 0);
}

function sortArrayDescending(arr) {
    return [...arr].sort((a, b) => b - a); 
}

function lowercaseFirstLetter(str) {
    if (!str) return str;
    return str[0].toLowerCase() + str.slice(1);
}

function findAverage(arr) {
    if (arr.length === 0) return 0; 
    let sum = arr.reduce((total, current) => total + current, 0);
    return sum / arr.length;
}

function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

console.log("1. calculateDifference(10, 4):", calculateDifference(10, 4));
console.log("2. isOdd(7):", isOdd(7));
console.log("2. isOdd(10):", isOdd(10));
console.log("3. findMin([5, 2, 9, 1, 7]):", findMin([5, 2, 9, 1, 7]));
console.log("4. filterEvenNumbers([1, 2, 3, 4, 5, 6]):", filterEvenNumbers([1, 2, 3, 4, 5, 6]));
console.log("5. sortArrayDescending([3, 1, 4, 1, 5, 9]):", sortArrayDescending([3, 1, 4, 1, 5, 9]));
console.log("6. lowercaseFirstLetter('Hello'):", lowercaseFirstLetter('Hello'));
console.log("7. findAverage([10, 20, 30]):", findAverage([10, 20, 30]));
console.log("8. isLeapYear(2024):", isLeapYear(2024));
console.log("8. isLeapYear(2023):", isLeapYear(2023));