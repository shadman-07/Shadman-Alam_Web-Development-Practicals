const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const opBox = document.getElementById("operator");
const resultBox = document.getElementById("result");
let operator = "";
let done = false;

function press(key) {
  if (done) clearAll();
  const box = operator ? num2 : num1;
  if (key === "." && box.value.includes(".")) return;

  if (key === ".") {
    box.value = (box.value || "0") + ".";
  } else if (box.value === "" || box.value === "0") {
    box.value = String(Number(key));
  } else {
    box.value += key;
  }
}

function setOperator(op) {
  if (done) {
    const last = resultBox.textContent;
    clearAll();
    if (!isNaN(Number(last))) num1.value = last;
  } else if (num2.value) {
    calculate();
    setOperator(op);
    return;
  }
  if (!num1.value) return;
  operator = op;
  opBox.textContent = op;
}

function calculate() {
  if (!num1.value || !num2.value) return;
  const a = Number(num1.value);
  const b = Number(num2.value);
  let result;

  if (operator === "+") result = a + b;
  else if (operator === "−") result = a - b;
  else if (operator === "×") result = a * b;
  else result = b === 0 ? "Cannot divide by zero" : a / b;

  if (typeof result === "number") result = parseFloat(result.toPrecision(12));
  resultBox.textContent = result;
  done = true;
}

function backspace() {
  if (done) return clearAll();
  if (num2.value) {
    num2.value = num2.value.slice(0, -1);
  } else if (operator) {
    operator = "";
    opBox.textContent = "";
  } else {
    num1.value = num1.value.slice(0, -1);
  }
}

function clearAll() {
  num1.value = "";
  num2.value = "";
  operator = "";
  done = false;
  opBox.textContent = "";
  resultBox.textContent = "";
}