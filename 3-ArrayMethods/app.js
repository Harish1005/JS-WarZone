// indexOf


function myIndexOf(array, searchItem) { //Creating array with parameters array and search item


   for (let i = 0; i < array.length - 1; i++) { // traverse the whole array
      if (array[i] === searchItem) { //finding the matching value with if condition
         return i; //if found it will return the i value
      }
   }
   return -1;// if there is no such value then it will return -1
}
const fruits = ["Banana", "Apple", "Mango", "Guvava"];
console.log(`The Index of fruits ${myIndexOf(fruits, "Mango")}`);


//last index of


function myLastIndexOf(array, searchItem) {


   for (let i = array.length - 1; i >= 0; i--) {
      if (array[i] === searchItem) {
         return i;
      }
   }
   return -1;
}

const vege = ["Carrot", "Brinjal", "Cucumber", "Bittergaurd"];
console.log(`The index of vege ${myLastIndexOf(vege, "Cucumber")}`);


// Array Includes


function myIncludes(array, searchItem) {


   for (let i = 0; i < array.length; i++) {

      if (array[i] === searchItem) {
         return true;
      }
   }
   return false;
}

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(myIncludes(numbers, 3));


// find


function myfind(array, subFunc) {

   for(let i = 0; i < array.length; i++){
      if(subFunc(array[i], i, array)){
         return array[i];
      }
   }
   return undefined;
}

const multiple = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20];

let multiFind = myfind(multiple, num => num <= 12);

console.log(multiFind);


// findindexof

function myfindindexof(array, subfunc) {

   for (let i = 0; i < array.length; i++){
      if(subfunc(array[i], i, array)){
         return i;
      }
   }
   return -1;
}

const add = [1, 2, 3, 6, 12, 24, 48, 96];

let addFindIndex = myfindindexof(add, num => num < 0);

console.log(addFindIndex)


// Findlast

function myfindlast(array, subfunc) {


   for(let i = array.length-1; i >= 0; i--) {
      if(subfunc(array[i], i, array)){
         return array[i];
      }
   }
   return undefined;
}

const sub = [20, 18, 15, 11, 6]

let subFindLast = myfindlast(sub, num => num > 11);

console.log(subFindLast);


// findlast index

function myfinslastindex(array, subfunc) {


   for(let i = array.length - 1; i >= 0; i--) {
      if(subfunc(array[i], i, array)){
         return i;
      }
   }
   return -1;
}

const random = [1,4,3,5,3,6,78,4,355,7,12];

let randomFindxLastIndex = myfinslastindex(random, num => num > 354);

console.log(randomFindxLastIndex);