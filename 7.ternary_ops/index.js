// 1. Basic Ternary Example
let age = 17;
console.log(age >= 18 ? "You are eligible to vote" : "You are not eligible to vote");
// since age = 17, it prints: You are not eligible to vote


// 2. Ternary with Reassignment
let score = 75;
let result = score >= 50 ? "Pass" : "Fail";
console.log(result); // Pass


// 3. Nested Ternary (like multiple if...else)
let marks = 85;
let grade = marks >= 90 ? "A" 
           : marks >= 70 ? "B" 
           : marks >= 50 ? "C" 
           : "F";
console.log(grade); // B


// 4. Ternary for Quick Decisions
let isLoggedIn = true;
console.log(isLoggedIn ? "Welcome back!" : "Please log in.");


// 5. Ternary in Function
function checkEvenOdd(num) {
  return num % 2 === 0 ? "Even" : "Odd";
}
console.log(checkEvenOdd(10)); // Even
console.log(checkEvenOdd(7));  // Odd
