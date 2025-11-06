

const taskForm = document.querySelector("#task-form")
const taskInput = document.querySelector("#task")
const taskList = document.querySelector(".collection")
const clearTasks = document.querySelector(".clear-tasks")
const searchList = document.querySelector("#search-task")


function loadAllListeners() {



   document.addEventListener("DOMContentLoaded", getTasks)

   taskForm.addEventListener("submit", addTask);

   clearTasks.addEventListener("click", clearList)

   taskList.addEventListener("click", removeTask)

   searchList.addEventListener("keyup", filterList)
}

loadAllListeners();

function addTask(e) {

   e.preventDefault();

   if (taskInput.value === "") {
      alert("Please fill the field")
   } else {

      const list = document.createElement("li")

      list.className = "collection-item"

      list.innerText = taskInput.value;

      const link = document.createElement("a");

      link.className = "delete-item secondary-content"

      link.innerHTML = `<i class="fa fa-remove"></i>`

      list.appendChild(link)

      taskList.appendChild(list)

      storeToLocalStorage(taskInput.value)

      taskInput.value = "";

   }


}


function clearList() {

   const list = Array.from(taskList.children);

   list.forEach(function (e) {
      e.remove();
   })

   clearLs();

}


function clearLs() {
   localStorage.removeItem("tasks")
}


function removeTask(e) {

   if (e.target.parentElement.classList.contains("delete-item")) {
      if (confirm("Are you Sure...?")) {
         e.target.parentElement.parentElement.remove();
      }
   }

   removeListLS(e.target.parentElement.parentElement)
}


function removeListLS (input) {
   let tasks;

   if(localStorage.getItem("tasks") === null) {
      tasks = [];
   } else {
      tasks = JSON.parse(localStorage.getItem("tasks"))
   }

   tasks.forEach(function (value, index){

      if(input.innerText === value) {
         tasks.splice(index, 1)
      }

   })

   localStorage.setItem("tasks", JSON.stringify(tasks))
}

function storeToLocalStorage(value) {


   let tasks;

   if (localStorage.getItem("tasks") === null) {
      tasks = [];
      tasks.push(value);
   } else {

      tasks = JSON.parse(localStorage.getItem("tasks"))

      tasks.push(value);
   }



   localStorage.setItem("tasks", JSON.stringify(tasks))

}


function getTasks() {

   let tasks;

   if (localStorage.getItem("tasks") === null) {
      tasks = [];
   } else {
      tasks = JSON.parse(localStorage.getItem("tasks"))
   }

   tasks.forEach(function (task) {

      const list = document.createElement("li")

      list.className = "collection-item"

      list.innerText = task;

      const link = document.createElement("a");

      link.className = "delete-item secondary-content"

      link.innerHTML = `<i class="fa fa-remove"></i>`

      list.appendChild(link)

      taskList.appendChild(list)

   })


}



function filterList (e) {

   const list = e.target.value.toLowerCase();

   document.querySelectorAll(".collection-item").forEach(function(value){
      const item = value.innerText.toLowerCase();

      if(item.indexOf(list) != -1){
         value.style.display = "block"
      } else{
         value.style.display = "none"
      }
   })
}

