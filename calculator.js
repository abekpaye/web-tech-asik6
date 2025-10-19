const currDisplay = document.querySelector(".curr-display");
const prevDisplay = document.querySelector(".prev-display");
const numberBtns = document.querySelectorAll(".number");
const operationBtns = document.querySelectorAll(".operation");
const clearBtn = document.querySelector(".clear");
const delBtn = document.querySelector(".delete");
const equalBtn = document.querySelector(".equal");

let currentOperand = "";
let previousOperand = "";
let operation = "";

function updateDisplay() {
    currDisplay.textContent = currentOperand;
    prevDisplay.textContent = operation ? previousOperand + " " + operation : "";
}

numberBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.textContent;
        if (value === "." && currentOperand.includes(".")) return;
        currentOperand += value;
        updateDisplay();
    });
});

operationBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        if (currentOperand === "") return;
        if (previousOperand !== "") calculate();
        operation = btn.textContent;
        previousOperand = currentOperand;
        currentOperand = "";
        updateDisplay();
    });
});

equalBtn.addEventListener("click", () => {
    calculate();
    updateDisplay();
});

clearBtn.addEventListener("click", () => {
    currentOperand = "";
    previousOperand = "";
    operation = "";
    updateDisplay();
});

delBtn.addEventListener("click", () => {
    currentOperand = currentOperand.slice(0, -1);
    updateDisplay();
});

function calculate() {
    const prev = parseFloat(previousOperand);
    const curr = parseFloat(currentOperand);

    if (isNaN(prev) || isNaN(curr)) return;

    let result = 0;

    if (operation === "+") {
        result = prev + curr;
    } else if (operation === "-") {
        result = prev - curr;
    } else if (operation === "×") {
        result = prev * curr;
    } else if (operation === "÷") {
        if (curr === 0) {
            currentOperand = "Error";
            previousOperand = "";
            operation = "";
            updateDisplay();
            return;
        }
        result = prev / curr;
    }

    currentOperand = result.toString();
    previousOperand = "";
    operation = "";
}
