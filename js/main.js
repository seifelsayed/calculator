document.getElementById("calculate").addEventListener("click", function () {
  var firstValue = document.getElementById("first-number").value;
  var secondValue = document.getElementById("second-number").value;
  var operation = document.getElementById("operation").value;
  var print = document.getElementById("print");

  if (firstValue === "" || secondValue === "") {
    print.textContent = "Please enter both numbers";
    print.classList.remove("text-success");
    print.classList.add("text-danger");
    return;
  }

  var firstNumber = Number(firstValue);
  var secondNumber = Number(secondValue);

  if (operation === "/" && secondNumber === 0) {
    print.textContent = "Cannot divide by zero";
    print.classList.remove("text-success");
    print.classList.add("text-danger");
    return;
  }

  var result;

  if (operation === "+") {
    result = firstNumber + secondNumber;
  } else if (operation === "-") {
    result = firstNumber - secondNumber;
  } else if (operation === "*") {
    result = firstNumber * secondNumber;
  } else if (operation === "/") {
    result = firstNumber / secondNumber;
  }

  print.textContent = result;
  print.classList.remove("text-danger");
  print.classList.add("text-success");
});
