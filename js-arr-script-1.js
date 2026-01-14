console.log("\t\t\tLab 4.1");

console.log("\n\nTask 1: Array Manipulation Basics");
let shoppingList = [];
let itemToAdd = "";
let itemToRemove = "";
let itemToFilter = "";

function addItem(itemToAdd) {
  console.log(shoppingList);
  // itemToAdd = prompt("Enter an item to add");
  // itemToAdd = taskInput.value;
  console.log(itemToAdd);
  shoppingList.push(itemToAdd);
  console.log(shoppingList);
}
addItem("Apple");

function removeItem() {
  console.log(shoppingList);
  if (shoppingList.length == 0) {
    console.log("Nothing to remove");
  } else {
    shoppingList.pop();
    console.log(shoppingList);
  }
}
removeItem();

function displayList() {
  console.log(shoppingList.length);
  if (shoppingList.length == 0) {
    console.log("Nothing to dispay");
  } else {
    console.log(shoppingList);
  }
}
console.log(displayList());

//====================
console.log("\n\nTask 2: Filter and Search an Array");
function addItem2() {
  console.log(shoppingList);
  itemToFilter = prompt("Enter an item to filter(add2a)");
  console.log(itemToFilter);
  if (shoppingList.includes(itemToFilter)) {
    console.log(itemToFilter + " is already in the list");
    console.log(shoppingList);
  } else {
    shoppingList.push(itemToFilter);
    console.log(shoppingList);
  }
}
console.log(addItem2());

function filterItems(itemToFilter) {
  console.log(shoppingList);
  // itemToFilter = prompt("Enter an item to filter");
  console.log(itemToFilter);
  if (shoppingList.includes(itemToFilter)) {
    console.log(itemToFilter + " is already in the list");
    console.log(shoppingList);
  } else {
    shoppingList.push(itemToFilter);
    console.log(shoppingList);
  }
}
console.log(filterItems(itemToFilter));

//====================
console.log("\n\nTask 3: Render the List in the Browser");

// function removeItem2(itemToRemove) {
//   console.log(shoppingList)
//   console.log(itemToRemove);
//   if (itemToRemove.length == 0) {
//     console.log("Nothing to remove");
//   } else {
//     shoppingList.pop();
//     console.log(shoppingList)
//   }
// }
// console.log(removeItem2("Brocoly"));

let taskInput = document.getElementById("taskInput");
let addTaskButton = document.getElementById("addTaskButton");
let taskList = document.getElementById("taskList");
// let taskText = taskInput.value;
// let taskText = prompt("Please enter a task!");

addTaskButton.addEventListener("click", function () {
  // shoppingList = [];
  let taskText = taskInput.value;
  // let taskText = prompt("Please enter a task!!!!!!!");

  if (taskText === "") {
    alert("Please you must enter a task!");
    let taskText = prompt("Please enter a task must");
    shoppingList.push(taskText);
    // return;
  } else {
    shoppingList.push(taskText);
  }

  for (let i = 0; i < shoppingList.length; i++) {
    console.log(shoppingList[i]);
    // const element = shoppingList[i];
    let listItem = document.createElement("li");
    listItem.innerText = shoppingList[i];

    taskList.appendChild(listItem);
  }
  taskInput.value = ""; // Clear the input field
  shoppingList = [];
});

// addTaskButton.addEventListener("enter", function () {
//   // shoppingList = [];
//   // let taskText = taskInput.value;
//   let taskText = prompt("Please enter a task!");

//   if (taskText === "") {
//     alert("Please enter a task!");
//     return;
//   }
//   shoppingList.push(taskText);

//   for (let i = 0; i < shoppingList.length; i++) {
//     console.log(shoppingList[i]);
//     // const element = shoppingList[i];
//     let listItem = document.createElement("li");
//     listItem.innerText = shoppingList[i];

//     taskList.appendChild(listItem );
//   }
//   taskInput.value = ""; // Clear the input field
//   shoppingList=[];
// });

taskList.addEventListener("click", function (event) {
  if (event.target.tagName === "LI") {
    taskList.removeChild(event.target);
  }
});
