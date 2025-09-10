let display = document.getElementById("display");
const operators = ["+", "-", "*", "/", "%"];

function append(value) {
  let current = display.value;
  let lastChar = current.slice(-1);
  if (operators.includes(value) && operators.includes(lastChar)) {
    return; 
  }
  display.value += value;
}
function clearDisplay() {
  display.value = "";
}
function deleteChar() {
  display.value = display.value.slice(0, -1);
}
function calculate() {
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = "Error";
  }
}