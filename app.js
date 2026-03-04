// 1. Load tasks when the page opens
document.addEventListener("DOMContentLoaded", loadTasks);

function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskValue = taskInput.value.trim();

    if (!taskValue) return;

    createTaskElement(taskValue, false);
    saveTasks(); // Save after adding

    taskInput.value = "";
    taskInput.focus();
}

function createTaskElement(taskValue, isCompleted) {
    const taskList = document.getElementById("tasklist");
    if (!taskList) return; // Guard: Stop if the list doesn't exist yet

    const listItem = document.createElement("li");
    listItem.clasName ="todo-item";

    listItem.style.display = "flex";
    listItem.style.justifyContent = "space-between";
    listItem.style.alignItems = "center";

    const taskSpan = document.createElement("span");
    taskSpan.textContent = taskValue;
    taskSpan.style.flexGrow = "1";
    taskSpan.style.cursor = "pointer";
    
    if (isCompleted) {
        taskSpan.classList.add("completed");
    }

    taskSpan.addEventListener("click", function() {
        taskSpan.classList.toggle("completed");
        saveTasks(); // Save the new state
    });

    //Edit button
    const btnContainer = document.createElement("div");
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit-btn";

    editBtn.onclick = () => {
        const newText = prompt("Edit Your task : ", taskSpan.textContent);
        if (newText) {
            taskSpan.textContent = newText;
            saveTasks(); // Save the new task text
        }
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", function(e) {
        e.stopPropagation(); // Prevents the span click from firing
        listItem.remove();
        saveTasks(); // Save the new list
    });
    btnContainer.appendChild(editBtn);
    btnContainer.appendChild(deleteBtn);
    listItem.appendChild(taskSpan);
    listItem.appendChild(btnContainer);
    taskList.appendChild(listItem);
}

// --- FIXED STORAGE FUNCTIONS ---

function saveTasks() {
    const tasks = [];
    const listItems = document.querySelectorAll("#tasklist li");
    
    listItems.forEach(li => {
        const span = li.querySelector("span");
        // FIX: Only try to read text if the span actually exists
        if (span) {
            tasks.push({
                text: span.textContent,
                completed: span.classList.contains("completed")
            });
        }
    });
    
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

function loadTasks() {
    // Clear the list first to prevent doubles
    const taskList = document.getElementById("tasklist");
    if (taskList) taskList.innerHTML = "";

    const savedData = localStorage.getItem("myTasks");
    if (!savedData) return; // Guard: If nothing is saved, just stop

    try {
        const savedTasks = JSON.parse(savedData);
        savedTasks.forEach(task => {
            createTaskElement(task.text, task.completed);
        });
    } catch (e) {
        console.error("Error loading tasks:", e);
    }
}

function clearAllTasks() {
    const tasklist = document.getElementById("tasklist");
    if (tasklist && confirm("Delete all tasks?")) {
        tasklist.innerHTML = "";
        localStorage.removeItem("myTasks");
    }
}
function DarkMode() {
    const body = document.body;
    const darkModeBtn = document.getElementById("dark_mode");

    //toggle the class on body
    body.classList.toggle("dark-theme");
    //update button text
    if(body.classList.contains("dark-theme")) {
        darkModeBtn.innerText = "Light Mode";
    }
    else{
        darkModeBtn.innerText = "Dark Mode";
    }
}
// function addTask() {
//     const taskList = document.getElementById("tasklist");
//     const taskInput = document.getElementById("taskInput");
//     const taskValue = taskInput.value.trim();

//     if(!taskValue) return;
    
//     if(taskValue) {
//         // const list = document.getElementById("tasklist");
//         const listItem = document.createElement("li");
//         listItem.style.display = "flex";
//         listItem.style.justifyContent = "space-between";
//         listItem.style.alignItems = "center";
//         // listItem.textContent = taskValue;


//         const taskSpan = document.createElement("span");
//         taskSpan.textContent = taskValue;
//         taskSpan.style.flexGrow = "1";
//         taskSpan.style.cursor ="pointer";

//         taskSpan.addEventListener("click", function() {
//             taskSpan.classList.toggle("completed");
//         });

//         //2.Delete Button Creation
//         const deleteBtn = document.createElement("button");
//         deleteBtn.textContent = "Delete";
//         deleteBtn.className = "delete-btn";

//         //Delete Button Logic
//         deleteBtn.addEventListener("click", function() {
//             taskList.removeChild(listItem);
//         });
//         listItem.appendChild(taskSpan);
//         listItem.appendChild(deleteBtn);
//         taskList.appendChild(listItem);
//         taskInput.value = "";
//         taskInput.focus();
//     }
// }


// function clearAllTasks() {
//     const tasklist = document.getElementById("tasklist");
//     while(tasklist.firstChild) {
//         tasklist.removeChild(tasklist.firstChild);
//     }
//     taskInput.focus();
// }
