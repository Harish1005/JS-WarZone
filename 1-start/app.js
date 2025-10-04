console.log("Hello World !");


// Add two numbers

console.log("Add two numbers");

let num1 = 10;
let num2 = 20;

let sum = num1 + num2;

console.log(sum);

// Display name and age

console.log("Display name and age");

let obj = {
   name: "Harish",
   age: 23
}

console.log(obj);

// area of a rectangle

console.log("area of rectangle");

let length = 10;
let width = 5;

let area = length * width;

console.log(area);

// Current year

console.log("Current year")

const year = new Date().getFullYear();
console.log("This year: " + year);

// Console log

console.log("i'm Harish Web Developer");

// Error message

console.log("Error message")

let age = 17;

if (age >= 18) {
   console.log("Eligible for voting")
} else {
   console.error("Not eligible for voting")
}

// Warning message

console.log("Go its a green signal")
console.warn("Get ready to go")
console.error("Not to go");


// Variables

// var 
// Var is the global scope when outside the function
// var is the functional scope when inside the function
// we can redeclare and reassign

var var_variable = "Welcome to var variable";
console.log(var_variable);

var var_variable = "welcome to VAR";
console.log(var_variable);



// let
// Let is a block scope
// We can re assign the value but we can't redeclare the variable name 

let let_variable = 25;
console.log(let_variable);

let_variable = 30;
console.log(let_variable);

// const
// const is a  block scope
// we can't redeclare and reassign the variable value

const pi = 3.14;

console.log(pi * 5);

// Swap two variables value

let a = 5;
let b = 3;
console.log("Before swap a value " + a);
console.log("Before swap b value " + b);
[a, b] = [b, a];


console.log("After swap a value " + a);
console.log("After swap B value " + b);

// shopping cart

console.log("Shopping cart");

let itemName = "Basket Ball"
let price = 3500;
let quantity = 150;

console.log("Item Name : " + itemName + " | price : " + price + " | quantity : " + quantity);


// Primitive data types

// number
let num = 10;
console.log(num);
console.log("Type of num " + typeof (num));

// String

let name = "Welcome";
console.log(name);
console.log("Type of name " + typeof (name));

// boolean

let yes = true;
console.log(yes);
console.log("Type of yes " + typeof (yes));

// Null

let null_ = null;
console.log(null_);
console.log("Type of null_ " + typeof (null_))

// Undefined

let non;
console.log(non);
console.log("Type of non " + typeof (non));

// Convert to number

let convertNumber = "10";
let convertedNumber = parseInt(convertNumber);

let finalNumber = convertedNumber + 20;

console.log(finalNumber)
console.log("the type of convertednumber " + typeof (finalNumber));

// Convert to number

let convertString = 12345;
let convertedString = convertString.toString();

let finalString = convertedString;

console.log(finalString)
console.log("the type of convertedstring " + typeof (finalString));


// truthy false

if ("Hello") console.log("Truthy: Non-empty string");
if ("") console.log("Truthy: Non-empty string");
if (!false) console.log("Falsy: Boolean false");
if (!true) console.log("Falsy: Boolean false");

if(1 === 1) console.log("Truthy: equal numbers")
if(2 !== 3) console.log("Falsy: not an equal numbers")