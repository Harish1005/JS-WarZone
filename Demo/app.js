

const inputText = document.querySelector(".name")
const warnText = document.querySelector(".warning")
const buttonSubmit = document.querySelector(".submit")

// buttonSubmit.addEventListener("click", function() {
//    // console.log(inputText.value)
// })

// inputText.addEventListener("keyup", function(){

//    console.log(inputText.value)
// })

function load() {

   inputText.addEventListener("keyup", inputValue)

}

load()


function inputValue (e) {

   e.preventDefault();

   const length = e.target.value.length

   console.log(length)

   if(length < 6){
      warnText.style.display = "block"
      buttonSubmit.style.display = "none"
   } else {
      buttonSubmit.style.display = "block"
      warnText.style.display = "none"
   }

}