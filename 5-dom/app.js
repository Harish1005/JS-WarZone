


let val;

val = document;
val = document.head;
val = document.body;
val = document.all;
val = document.title;
val = document.doctype;
val = document.URL;
val = document.domain;


// console.log(val)


// Document single element

const task = document.getElementById("task-title");


task.style.backgroundColor = "yellow"
task.style.padding = "10px"
task.style.display = "inline"
task.style.color = "#FF5678"

task.innerText = "Tasks To Do"

task.innerHTML = "<strong>Tasks TODO</strong>"


// console.log(task)

// console.log(document.querySelector("#task-title"))
// console.log(document.querySelector(".collection-item"))


// Document multi elements

const items = document.getElementsByClassName("collection-item")

// items.style.backgroundColor = "blue"

items[0].style.backgroundColor = "blue"
items[1].style.backgroundColor = "blue"
items[2].style.backgroundColor = "blue"
items[3].style.backgroundColor = "blue"
items[4].style.backgroundColor = "blue"


for(let i = 0; i < items.length; i++){
   items[i].style.backgroundColor = "indigo"
   items[i].style.color = "White"
   items[i].style.fontSize = "24px"
}



// console.log(items)



const arr = [1, 2, 3, 4, 5];

arr.forEach( function(val, index, array) {
   console.log(val + " - " + index)
   console.log(array)
} )


const toArray = Array.from(items);

console.log(toArray);

console.log(typeof toArray)


toArray.forEach( function(val, index) {
   console.log(`${val.innerText} -> ${index}`)
})