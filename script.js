const input = document.getElementById("namn")
const button = document.getElementById("namnKlar")

function greet() {
  let namn = input.value;
  alert("Hej " + namn + ", vill du spela? 🔫");
}

button.addEventListener("click", greet);