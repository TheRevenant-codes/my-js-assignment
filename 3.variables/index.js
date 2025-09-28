//types of variables

// 1. var (old style, function-scoped, hoisted)
var city = "Lagos";
console.log(city); // Lagos

city = "Abuja"; // you can reassign
console.log(city); // Abuja

// BUT var has problems: it ignores block scope
if (true) {
  var x = 10;
}
console.log(x); // 10 (still visible outside the if block!)


// 2. let (modern, block-scoped, can reassign)
let user = "Christa";
console.log(user); // Christa

user = "Jason"; // you can reassign
console.log(user); // Jason

// let respects block scope
if (true) {
  let y = 20;
  console.log(y); // 20 (works inside)
}



// 3. const (modern, block-scoped, cannot reassign)
const PI = 3.14159;
console.log(PI); // 3.14159

// BUT with objects/arrays, you can still change contents
const numbers = [1, 2, 3];
numbers.push(4); // 
console.log(numbers); // [1, 2, 3, 4]

