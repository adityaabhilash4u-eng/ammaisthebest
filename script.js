const from = document.querySelector('.form');
const imput = document.querySelector('.search-input');

let answer = "";

from.addEventListener("submit", function(event) {
    event.preventDefault();

answer = imput.value;

if (answer === "Multiplication" || answer === "multiplication" || answer === "multiply" || answer === "Multiply" || answer === "Times" || answer === "times"    ) {
    alert("Correct!");
    document.querySelector('.image').style.visibility = "visible";
}
else {
    alert("Wrong! Try Again.");
}
});