

// hello world

console.log("Hello World!");

// Variables

// var 
// Var is the global scope when outside the function
// var is the functional scope when inside the function
// we can redeclare and reassign

var var_variable = "Welcome to var variable";
console.log(var_variable);

var_variable = "welcome to VAR";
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


// Add, Subs, Mul, & Div

console.log('Add, Sub, Mul & Div');


function cals(a, b){
   console.log("Inputs are " + a + "," + b);
   console.log(a + b);
   console.log(a - b);
   console.log(a * b);
   console.log(a / b);
}

cals(2, 3);


// Converting String and Numbers

let toNumber = "100";
let numberChanged = Number(toNumber);

console.log(`the string in ${toNumber} and it is change to number ${numberChanged}`);
console.log(typeof numberChanged);

// Converting Number to String

let toStringy = 100;
let stringChanged = toStringy.toString();

console.log(`the number in ${toStringy} and it is change to string ${stringChanged}`);
console.log(typeof stringChanged);

// Object

let obj1 = {
   name: "Veera",
   age: "20",
   hobby: "Cricket"


}
console.log(obj1);

console.log(obj1.name);
console.log(obj1.age);
console.log(obj1.hobby);

// Array

let fruitsArray = ["Apple", "Pomegranate", "Mango", "Guvava", "PineApple"];

console.log(fruitsArray);
console.log(`The 3rd fruit in array is ${fruitsArray[2]}`);

// Function

const greet = function(firstName) {
   console.log(`Welcome onboard "${firstName}"`);
}

greet("Veera");

// If-else

let positiveNum = 3;
let negativeNum = -1;
let zero = 0;


if (positiveNum > 0){
   console.log("Positive");
} else if (positiveNum < 0){
   console.log("negative");
} else {
   console.log("Zero")
}

if (negativeNum > 0){
   console.log("Positive");
} else if (negativeNum < 0){
   console.log("negative");
} else {
   console.log("Zero")
}

if (zero > 0){
   console.log("Positive");
} else if (zero < 0){
   console.log("negative");
} else {
   console.log("Zero")
}

// Switch case

let day = 1;


switch (day){
   case 0:
      console.log("Sunday");
      break;
   case 1:
      console.log("Monday");
      break;
   case 2:
      console.log("Tuesday");
      break;
   case 3:
      console.log("Wednesday");
      break;
   case 4:
      console.log("Thursday");
      break;
   case 5:
      console.log("Friday");
      break;
   case 6:
      console.log("Saturday");
      break;
   
   default:
      console.log("Leave")
}

// Loop

for(let i = 1; i <= 10; i++){
   console.log(i);
}