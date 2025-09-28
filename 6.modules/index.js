// 1. myMath.js (Exporting from a module)
export const PI = 3.14159
export function add(a, b) {
  return a + b
}
export function multiply(a, b) {
  return a * b
}
// Here I created a module that exports a constant and two functions


// 2. greetings.js (Another module)
export default function sayHello(name) {
  return `Hello, ${name}!`
}
// This one has a default export (so I don’t need curly braces when importing)


// 3. main.js (Importing modules)
import { PI, add, multiply } from "./myMath.js"
import sayHello from "./greetings.js"

console.log("Using PI:", PI)
console.log("Add:", add(5, 3))
console.log("Multiply:", multiply(4, 7))
console.log(sayHello("Dalia"))

// In main.js I imported stuff from myMath.js and greetings.js
// This shows how modules help us organize code and reuse it
