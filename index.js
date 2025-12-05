let taskInput = document.querySelector("#taskInput");
let addTaskBtn = document.querySelector("#addTaskBtn");
let taskList = document.querySelector("#taskList");
let saveList = document.querySelector(".saveList")
let loadListBtn = document.querySelector(".loadList")
let clearStorageBtn = document.querySelector(".clearStorage");
let enableJSToUse = document.querySelector(".enableJSToUse");

let listingTasks = [];

enableJSToUse.textContent = "";

let addTask = () => {
    const li = document.createElement("li");
    li.classList.add("theTask")
    let enteredText = taskInput.value;
    listingTasks.push(enteredText);
    console.log(listingTasks);

    li.innerHTML = `<input type="checkbox" class="check"> <p>${enteredText}</p> <button class="delete">Delete</button>`;

    taskList.appendChild(li);
}

let clearSavedList = () => {
    localStorage.clear();
}

let loadList = () => {
    let getList = localStorage.getItem("Tasks");

    let parsedList = JSON.parse(getList);

    parsedList.forEach(element => {
        const li = document.createElement("li");
        li.classList.add("theTask");
        let enteredText = element;
        console.log(element);
        li.innerHTML = `<input type="checkbox" class="check"> <p>${enteredText}</p> <button class="delete">Delete</button>`;

        taskList.appendChild(li);
    });
}

let saveListF = () => {
    console.log(listingTasks);
    localStorage.setItem("Tasks", JSON.stringify(listingTasks));
}

let deleteTask = (event) => {
    const target = event.target;

    if (target.classList.contains("delete")) {
        let task = event.target.closest("li");
        task.remove();
    }
}

let completeTask = (event) => {
    const target = event.target;

    if (target.classList.contains("check")) {
        let task = event.target.closest("li");

        if (target.checked) {
            task.classList.add("done")
        } else {
            task.classList.remove("done")
        }
    }
}

addTaskBtn.addEventListener("click", addTask);
taskList.addEventListener("click", deleteTask);
taskList.addEventListener("click", completeTask);
saveList.addEventListener("click", saveListF);
loadListBtn.addEventListener("click", loadList);
clearStorageBtn.addEventListener("click", clearSavedList);