//task 0
console.log("Aida SE-2429");
alert("Hello, JavaScript World!");

//task 1
let num = 5;
let string1 = "Hello";
let string2 = "World!"
let bool = true;

let res = num * 2;
console.log(res)

let conc = string1 + " " + string2;
console.log(conc);

//task 2
const changeTextBtn = document.getElementById("changeTextBtn");
changeTextBtn.addEventListener("click", changeText);
function changeText() {
    document.getElementById("text").textContent = "Good evening!";

}

//task 3
const changeBgBtn = document.getElementById("changeBgBtn");
changeBgBtn.addEventListener("click", changeBg);
function changeBg() {
    document.getElementById("container").style.backgroundColor = "pink";

}

const changeFSBtn = document.getElementById("changeFSBtn");
changeFSBtn.addEventListener("click", changeFS);
function changeFS() {
    document.getElementById("container").style.fontSize = "30px";

}

//task 4
const addItemBtn = document.getElementById("addItemBtn");
const removeItemBtn = document.getElementById("removeItemBtn");
const itemList = document.getElementById("itemList");
const items = ["Web Technologies", "Operating Systems", "Software Design Patterns"];
let currentIndex = 0;

addItemBtn.addEventListener("click", addItem);
function addItem() {
    if (currentIndex < items.length) {
        const li = document.createElement("li");
        li.textContent = items[currentIndex];
        itemList.appendChild(li);
        currentIndex++;
    } else {
        alert("The list is full");
    }

}

removeItemBtn.addEventListener("click", removeItem);
function removeItem() {
    if (currentIndex != 0) {
        itemList.removeChild(itemList.lastElementChild);
        currentIndex--;
    } else {
        alert("Nothing to delete!");
    }
}

//task 5
const box = document.getElementById("box");

box.addEventListener("mouseover", changeColor)
function changeColor() {
    box.style.backgroundColor = "cyan";
}

box.addEventListener("mouseout", returnColor)
function returnColor() {
    box.style.backgroundColor = "plum";
}

//task 6
const input = document.getElementById("input");
const display = document.getElementById("display");
input.addEventListener("keyup", displayInput);

function displayInput() {
    display.textContent = input.value;
}