// 1. Spread Operator in Arrays
let oddNums = [1, 3, 5]
let evenNums = [2, 4, 6]
let allNums = [...oddNums, ...evenNums]
console.log("Spread Operator with Arrays:", allNums) 
// It spreads the values of the arrays into a new one


// 2. Spread Operator in Objects
let student1 = { name: "Dalia", age: 17 }
let student2 = { ...student1, grade: "A" }
console.log("Spread Operator with Objects:", student2) 
// It copies all key-value pairs from student1 and adds new ones


// 3. Spread Operator with Functions
function sum(x, y, z) {
  return x + y + z
}
let numbers = [10, 20, 30]
console.log("Spread Operator with Functions:", sum(...numbers)) 
// Instead of passing numbers one by one, spread puts them inside
