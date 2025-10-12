
// function to reverse string

const reverseString = function (string) {
   let reversedString = "";

   for (let i = string.length-1; i >= 0; i--){
      reversedString += string[i];
   }

   return reversedString
}

console.log(reverseString("hello"))
console.log(reverseString("harish"))

// return large number

const largeNumber = function (array) {

   let large = array[0];

   for (let i = 0; i < array.length; i++){
      if(array[i] > large) {
         large = array[i];
      }
   }

   return large;
}

console.log(largeNumber([2,3,4,21,42,1,3,11,1121]))

// Map method



function mymap(array, subfunc) {
   const newArray = [];

   for (let i = 0; i < array.length; i++){
      newArray.push(subfunc(array[i], i, array));
   }

   return newArray;
}

const array1 = [2,3,1,43,254,664,75,7];

const result = mymap(array1, function(num) {
   return num * 3;
})

console.log(result);


// Strting palindrome

const palindrome = function(string) {
   
   let check = ""

   for (let i = string.length -1; i >=0; i--){
      check += string[i]
   }

   if (check === string) {
      return true;
   } else {
      return false;
   }
}

console.log(`the string is madam ${palindrome("madam")}`)
console.log(`the string is father ${palindrome("father")}`)
console.log(palindrome(`the string is mom ${palindrome("mom")}`))


// vowels

const vowels = function (string) {

   let count = 0;

   for (let i = 0; i < string.length; i++) {
      if (string[i] === "a"){
         count++;
      } else if (string[i] === "e"){
         count++;
      } else if(string[i] === "i"){
         count++;
      } else if(string[i] === "o"){
         count++;
      } else if (string[i] === "u"){
         count++;
      }
   }

   return count;
}

console.log(vowels("aeioueee"));


// ternary operator


const vote = function (age) {
   (age >= 18 ? console.log("Adult") : console.log("Minor"));
}

vote(70);

// Nested object

const object1 = {
   name: "Harish",
   designation: "MCA",
   domain: "WEb Developer",
   techStack: {
      language: "Python",
      database: "MongoDB",
      stack: "MERN"
   },
   workPrefer: "Remote" 
}

console.log(object1.techStack.stack);

// For Each

const array = ["Harish", 23, "Web Developer", "CubicDesignz"]

array.forEach( (val) => {
   console.log(val);
})

// add values of array

function sum(numbers) {
  return numbers.reduce(function(val, cur) {
   return val + cur
  }, 0); 
}

console.log(sum([20,50,7,8,5,3]));

// combained array

const combained = function(array1, array2){
   console.log(...array1,...array2);
}

combained([1,2,3], [4,5,6]);