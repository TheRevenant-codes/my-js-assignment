//types of classes

// 1. Basic Class
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(`${this.name} makes a noise.`);
  }
}

let dog = new Animal("Buddy");
dog.speak(); // Buddy makes a noise.


// 2. Class Expressions

// Anonymous class expression
const Vehicle = class {
  constructor(type) {
    this.type = type;
  }
  move() {
    console.log(`${this.type} is moving.`);
  }
};

let car = new Vehicle("Car");
car.move(); // Car is moving.

// Named class expression
const Phone = class Mobile {
  constructor(model) {
    this.model = model;
  }
  ring() {
    console.log(`${this.model} is ringing.`);
  }
};

let iphone = new Phone("iPhone 14");
iphone.ring(); // iPhone 14 is ringing.


// 3. Static Methods & Properties
class MathHelper {
  static PI = 3.14159; // static property

  static add(a, b) {   // static method
    return a + b;
  }
}

console.log(MathHelper.PI);          // 3.14159
console.log(MathHelper.add(5, 10));  // 15


// 4. Getters and Setters
class Person {
  constructor(name) {
    this._name = name;
  }

  get name() {
    return this._name.toUpperCase();
  }

  set name(newName) {
    this._name = newName.trim();
  }
}

let p = new Person(" Emmanuel ");
console.log(p.name); // EMMANUEL
p.name = " Sarah ";
console.log(p.name); // SARAH


// 5. Private Fields & Methods
class BankAccount {
  #balance = 0; // private field

  deposit(amount) {
    this.#balance += amount;
  }

  withdraw(amount) {
    if (amount <= this.#balance) {
      this.#balance -= amount;
      console.log(`Withdrew ${amount}. New balance = ${this.#balance}`);
    } else {
      console.log("Insufficient funds!");
    }
  }

  getBalance() {
    return this.#balance;
  }
}

let acc = new BankAccount();
acc.deposit(1000);
console.log(acc.getBalance()); // 1000
acc.withdraw(300);             // Withdrew 300. New balance = 700
