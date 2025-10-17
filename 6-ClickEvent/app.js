

// Creating task

document.querySelector("#submit-btn").addEventListener("click", function(e) {
   e.preventDefault();

   const task = document.querySelector("#task").value;

   const ul = document.querySelector(".collection");

   const createLi = document.createElement("li");

   createLi.className = "collection-item";

   createLi.innerText = task;

   const createA = document.createElement("a");

   createA.className = "delete-item secondary-content"

   createA.innerHTML = `<i class="fa fa-remove"></i>`

   createLi.append(createA)

   ul.append(createLi);

})



// Clear task

document.querySelector(".clear-tasks").addEventListener("click", function(){
   const revomeLi = document.querySelectorAll(".collection li")

   revomeLi.forEach( function(e) {
      e.remove();
   })
})