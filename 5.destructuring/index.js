// 1. Array Destructuring

// normal way
let fruits = ["apple", "banana", "mango"];
let first = fruits[0];
let second = fruits[1];
console.log(first, second); // apple banana

// using destructuring (shorter)
let [a, b, c] = fruits;
console.log(a, b, c); // apple banana mango

// skipping items
let [x, , z] = fruits;
console.log(x, z); // apple mango

// adding default values
let [p, q, r, s = "orange"] = fruits;
console.log(s); // orange (because 4th item didn't exist)


// 2. Object Destructuring

let student = {
  name: "Christa",
  age: 17,
  course: "Software Engineering"
};

// normal way
console.log(student.name);
console.log(student.age);

// destructuring way
let { name, age, course } = student;
console.log(name, age, course); // Christa 17 Software Engineering

// renaming while destructuring
let { name: studentName, age: studentAge } = student;
console.log(studentName, studentAge); // Christa 17

// adding defaults
let { school = "Babcock" } = student;
console.log(school); // Babcock (since not in object)


// 3. Nested Destructuring

let user = {
  id: 1,
  profile: {
    username: "emmanuel",
    email: "emma@email.com"
  }
};

let { profile: { username, email } } = user;
console.log(username, email); // emmanuel emma@email.com
