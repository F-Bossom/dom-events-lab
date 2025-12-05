/*-------------------------------- Constants --------------------------------*/
const buttons = document.querySelectorAll(".button");
const calculator = document.querySelector("#calculator");

/*-------------------------------- Variables --------------------------------*/
let currentInput = "";
let previousInput = "";
let operator = "";

/*------------------------ Cached Element References ------------------------*/
const display = document.querySelector(".display");

/*----------------------------- Event Listeners -----------------------------*/
calculator.addEventListener("click", (event) => {
  const value = event.target.innerText;

  //ignore "clicks" on empty space inside #calculator
  if (!event.target.classList.contains("button")) {
    console.log("Clicked something that isn't a button");
  }

  //number buttons
  if (event.target.classList.contains("number")) {
    currentInput += value;
    display.innerText = currentInput;
  }

  //to clear
  if (value === "C") {
    currentInput = "";
    previousInput = "";
    operator = "";
    display.innerText = "0";
  }

  //operators (+ - * /)
  if (event.target.classList.contains("operator") && value != "C") {
    operator = value;
    previousInput = currentInput;
    currentInput = "";
  }

  //equals button output
  if (event.target.classList.contains("equals")) {
    const num1 = +previousInput;
    const num2 = +currentInput;
    let result;

    switch (operator) {
      case "+":
        result = num1 + num2;
        break;
      case "-":
        result = num1 - num2;
        break;
      case "*":
        result = num1 * num2;
        break;
      case "/":
        result = num1 / num2;
        break;
    }
    display.innerText = result;
    currentInput = result.toString();
    previousInput = "";
    operator = "";
  }
});

/*-------------------------------- Functions --------------------------------*/
