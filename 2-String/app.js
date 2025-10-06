// String Length

console.log("String Length -->")

let word = "Welcome to JavaScript";
console.log(word.length)

// CharAT

console.log("CharAt -->")

let char1 = word.charAt(12);
console.log("CharAt in " + word + " " + char1);

let char2 = word.charAt(20);
console.log("CharAt in " + word + " " + char2);


// Char codeAt

console.log("CharCodeAt -->")

let charCode = word.charCodeAt(20);
console.log("CharCodeAt in " + word + " " + charCode); // Same as ASCII 

// Concat

console.log("Concatination -->")

console.log("Before concatination " + word);


let concat = word.concat(" ", "Development");
console.log("After concatination " + concat);

// String at()

console.log("String at -->")

let atpara = word.at(3);
console.log("String at "+ word + " " +`"${atpara}"`);

let atsqr = word.at(20);
console.log("String at "+ word + " " +`"${atsqr}"`);

// Slice

console.log("Slice -->")

let sliceWord = word.slice(0, 15)
console.log("After slice " + word +  " " + `"${sliceWord}"`)

let sliceOne = word.slice(11);
console.log("After slice " + word +  " " + `"${sliceOne}"`)

// Substring

console.log("Substring -->");

let subString = word.substring(11, 21);
console.log(subString);

// UpperCase and LowerCase

console.log("Upper and Lower case -->")


console.log("UpperCase -->")
let upperCase = word.toUpperCase();
console.log(upperCase);

console.log("LowerCase -->")
let lowerCase = word.toLowerCase();
console.log(lowerCase);

// WellFormed

console.log("Wellformed -->");

let wellFormed = word.isWellFormed();
console.log(wellFormed);

console.log("Not Wellformed");

let notWellFormedWord = "Hello World \uD800"
console.log("The sentence is " + notWellFormedWord)

console.log(notWellFormedWord.isWellFormed());

let toWellFormed = notWellFormedWord.toWellFormed();

console.log("Changed to well formed " + toWellFormed)


// Trim Method

console.log("Trim method -->")

let newWord = "   Harish    ";
console.log("Before trim " + newWord);

let trim = newWord.trim()
console.log("After trim " + trim);


console.log("TrimStart -->");

let trimStart = newWord.trimStart();
console.log("After Trim start " + trimStart)
console.log(newWord.length);
console.log(trimStart.length)


console.log("TrimEnd -->");

let trimEnd = newWord.trimEnd();
console.log("After Trim start " + trimEnd)
console.log(newWord.length);
console.log(trimEnd.length)

// Pad Method

console.log("Pad method -->");

console.log("PadStart -->")

let string1 = "20"

console.log("Before pad " + string1)

let afterPadStart = string1.padStart(3, "0");
console.log("After pad " + afterPadStart)

console.log("PadEnd -->")

let string2 = "20"

console.log("Before pad " + string2)

let afterPadEnd = string2.padEnd(5, "0CC");
console.log("After pad " + afterPadEnd)

// Repeat

console.log("Repeat Method -->")

let repeatWord = word.repeat(2);
console.log(repeatWord);

// Replace

console.log("Replace -->")

let replaceWord = concat.replace("Development", "Mode")

console.log("Before replace " + concat)
console.log("After replace " + replaceWord)

console.log("Replace all")

let replaceAllWord = "I love cats. Cats are very easy to love. Cats are very popular."

console.log("Before replace " + replaceAllWord);
replaceAllWord = replaceAllWord.replaceAll("Cats", "Lions")
replaceAllWord = replaceAllWord.replaceAll("cats", "lions")
console.log("After Replace all " + replaceAllWord)

// Split

console.log("Split -->");

let splitWord = word.split(" ")
console.log("Splitted by space")
console.log(splitWord)

splitWord = word.split("a")
console.log("Splitted by A")
console.log(splitWord)