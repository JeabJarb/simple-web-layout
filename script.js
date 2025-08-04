const button = document.getElementById("button");
const instruction = document.getElementById("instruction");
const message = document.getElementById("message");

let count = 0;
button.addEventListener("click", () => {
  count++;
  instruction.style.display = "none";

  if (count === 1) {
    button.textContent = "Click again!";
    message.textContent = "Hello!";
  } else if (count === 2) {
    button.textContent = "Click again!!";
    message.textContent = "How are you?";
  } else if (count === 3) {
    button.textContent = "Click again!!!";
    message.textContent = "Thank you";
  } else if (count === 4) {
    button.textContent = "Click again!!!!";
    message.textContent = "Goodbye!";
  } else if (count === 5) {
    button.textContent = "Click to reset";
    message.textContent = "You have reached the end of the messages.";
    count = 0;
  }
});
