// 1. Original array
let oddNums = [11, 13, 15, 17, 19];
console.log("Original odd numbers:", oddNums);

// 2. .map() → transforms each value and makes a NEW array
let cubeOddNums = oddNums.map(oddnum => oddnum * oddnum * oddnum);
console.log("Cubed odd numbers:", cubeOddNums);

// 3. .filter() → keeps only values that match a condition
let bigOdds = oddNums.filter(num => num > 15);
console.log("Odd numbers greater than 15:", bigOdds);

// 4. .forEach() → goes through each value, but does NOT return a new array
console.log("Printing each odd number using forEach:");
oddNums.forEach(num => console.log(num));

// 5. .find() → finds the FIRST value that matches
let firstBigOdd = oddNums.find(num => num > 12);
console.log("First odd number greater than 12:", firstBigOdd);

// 6. .reduce() → reduces the array to a single value
let sum = oddNums.reduce((total, num) => total + num, 0);
console.log("Sum of odd numbers:", sum);

// 7. .some() → checks if AT LEAST one value matches
let has15 = oddNums.some(num => num === 15);
console.log("Does the array contain 15?", has15);

// 8. .every() → checks if ALL values match
let allAbove10 = oddNums.every(num => num > 10);
console.log("Are all odd numbers greater than 10?", allAbove10);

// 9. .sort() → sorts the array (careful: it changes the original!)
let sortedDescending = [...oddNums].sort((a, b) => b - a);
console.log("Sorted descending:", sortedDescending);

// 10. .includes() → checks if a value exists
console.log("Does the array include 17?", oddNums.includes(17));
