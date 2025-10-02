// html elements
var modal = document.getElementById("modal");
var statusInput = document.getElementById("status");
var categoryInput = document.getElementById("category");
var titleInput = document.getElementById("title");
var descriptionInput = document.getElementById("description");

var newTaskBtn = document.getElementById("newTask");
var addBtn = document.getElementById("addBtn");
var updateBtn = document.getElementById("updateBtn");

var searchInput = document.getElementById("searchInput");

let updateIndex;
//global variables
const titleRegex = /^[A-Z][a-z]{3,}/;
const descRegex = /\w{5,100}/;
var tasksArr = getTasksToLoacalStorage();
var containers = {
  nextUp: document.getElementById("nextUp"),
  inProgress: document.getElementById("inProgress"),
  done: document.getElementById("done"),
};
var countersElement = {
  nextUp: document.querySelector("#nextUp").querySelector("span"),
  inProgress: document.querySelector("#inProgress").querySelector("span"),
  done: document.querySelector("#done").querySelector("span"),
};
var couneters = {
  nextUp: 0,
  inProgress: 0,
  done: 0,
};

displayAllTasks();

//funcions
function showModal() {
  window.scroll(0, 0);
  modal.classList.replace("d-none", "d-flex");
  document.body.style.overflow = "hidden";
}
function hideModal() {
  modal.classList.replace("d-flex", "d-none");
  document.body.style.overflow = "auto";
}

function addTask() {
  if (
    validate(titleInput, titleRegex) &&
    validate(descriptionInput, descRegex)
  ) {
    var task = {
      status: statusInput.value,
      category: categoryInput.value,
      title: titleInput.value,
      description: descriptionInput.value,
      bgColor: "#0d1117",
    };
    //important log

    //   console.log({task:task}); if task the same name of task make it task only
    //   console.log({ task });

    tasksArr.push(task);
    setTasksToLoacalStorage();
    displayTask(tasksArr.length - 1);

    hideModal();
  } else {
    alert("try again");
  }
}
function setCouner(status) {
  countersElement[status].innerHTML = +countersElement[status].innerHTML + 1;
}
function displayTask(index) {
  var taskHTML = `
    <div class="task" style="background-color:${tasksArr[index].bgColor}">
      <h3 class="task-capitalize">${tasksArr[index].title}</h3>
      <p class="description text-capitalize">${tasksArr[index].description}</p>
      <h4 class="category ${tasksArr[index].category} text-capitalize">${tasksArr[index].category}</h4>
      <ul class="task-options list-unstyled d-flex gap-3 fs-5 m-0">
        <li>
          <i class="bi bi-pencil-square" onClick="getTaskInfo(${index})"></i>
        </li>
        <li>
          <i class="bi bi-trash-fill" onClick="deleteTask(${index})"></i>
        </li>
        <li><i class="bi bi-palette-fill" onClick="changeBgColor(event,${index})"></i></li>
      </ul>
    </div>`;
  containers[tasksArr[index].status].querySelector(".tasks").innerHTML +=
    taskHTML;
  setCouner(tasksArr[index].status);
}
function displayAllTasks() {
  for (var i = 0; i < tasksArr.length; i++) {
    displayTask(i);
  }
}

function setTasksToLoacalStorage() {
  localStorage.setItem("tasks", JSON.stringify(tasksArr));
}
function getTasksToLoacalStorage() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

function deleteTask(index) {
  tasksArr.splice(index, 1); //.toSplice() dont change the origenal array but generate new one
  setTasksToLoacalStorage();
  resetContainers();
  resetCounters();
  displayAllTasks();
}
function resetContainers() {
  for (container in containers) {
    containers[container].querySelector(".tasks").innerHTML = "";
    // console.log(couneters[container]);
  }
}
function resetCounters() {
  for (couneter in couneters) {
    countersElement[couneter].innerHTML = 0;
  }
}

function searchTasks() {
  resetContainers();
  resetCounters();
  var term = searchInput.value;
  for (var i = 0; i < tasksArr.length; i++) {
    if (
      tasksArr[i].title.toLowerCase().includes(term.toLowerCase()) ||
      tasksArr[i].category.toLowerCase().includes(term.toLowerCase())
    ) {
      displayTask(i);
    }
  }
}
//update task
function getTaskInfo(index) {
  updateIndex = index;
  showModal();
  statusInput.value = tasksArr[index].status;
  categoryInput.value = tasksArr[index].category;
  titleInput.value = tasksArr[index].title;
  descriptionInput.value = tasksArr[index].description;
  addBtn.classList.replace("d-block", "d-none");
  updateBtn.classList.replace("d-none", "d-block");
}

function updateTask() {
  //get user data

  //array => task index =>change data from array
  tasksArr[updateIndex].status = statusInput.value;
  tasksArr[updateIndex].title = titleInput.value;
  tasksArr[updateIndex].category = categoryInput.value;
  tasksArr[updateIndex].description = descriptionInput.value;

  // //edit local storage
  setTasksToLoacalStorage();
  // //reset container
  resetContainers();
  // //reset  counter
  resetCounters();
  //hide modal
  hideModal();
  // //display
  displayAllTasks();
}

const colors = ["#FAEF9B", "#D5F0C1", "#F3CCF3", "#C5FFF8"];
function changeBgColor(event, index) {
  const color = colors[Math.trunc(Math.random() * colors.length)];

  tasksArr[index].bgColor = color;
  setTasksToLoacalStorage();

  event.target.closest(".task").style.backgroundColor = color;

  // resetContainers();
  // resetCounters();
  // displayAllTasks();
}

//add or edit task  validation

function validate(element, regex) {
  if (regex.test(element.value)) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    element.parentElement.nextElementSibling.classList.replace(
      "d-block",
      "d-none"
    );
    return true;
  }
  element.classList.add("is-invalid");
  element.classList.remove("is-valid");
  element.parentElement.nextElementSibling.classList.replace(
    "d-none",
    "d-block"
  );

  return false;
}
//events

newTaskBtn.addEventListener("click", showModal);
addBtn.addEventListener("click", addTask);
//2 ways to hide modal

modal.addEventListener("click", function (e) {
  if (e.target.id === "modal") {
    hideModal();
  }
});
document.addEventListener("keyup", function (e) {
  if (e.code === "Escape") {
    hideModal();
  }
});
searchInput.addEventListener("input", searchTasks);
updateBtn.addEventListener("click", updateTask);

titleInput.addEventListener("input", function () {
  validate(titleInput, titleRegex);
});
descriptionInput.addEventListener("input", function () {
  validate(descriptionInput, descRegex);
});
