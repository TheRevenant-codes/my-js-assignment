// 1. Normal function (old way)
function greet(name) {
  console.log("Hello " + name + "!");
}
greet("Emmanuel");

// 2. Arrow function (newer, shorter way)
const happyBirthday = (name) => {
  console.log(` Happy birthday ${name}! `);
};
happyBirthday("Dalia");
happyBirthday("Jason");

// 3. Arrow function with multiple parameters
const add = (a, b) => {
  return a + b;
};
console.log("5 + 3 =", add(5, 3));

// 4. Arrow function with one-line return (no need for {} or return)
const multiply = (a, b) => a * b;
console.log("6 * 7 =", multiply(6, 7));

// 5. Arrow function with no parameters
const sayHello = () => console.log("Hello World!");
sayHello();

// 6. Arrow function used inside an array method
let numbers = [1, 2, 3, 4, 5];
let doubled = numbers.map(num => num * 2);
console.log("Original:", numbers);
console.log("Doubled:", doubled);
