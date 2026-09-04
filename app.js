const API_URL = "http://localhost:5000/api/todos";

// Page load hote hi todos MongoDB se lao
document.addEventListener("DOMContentLoaded", getTasks);


// READ - MongoDB se todos lena
async function getTasks() {
  try {
    const response = await fetch(API_URL);
    const todos = await response.json();

    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    todos.forEach((todo) => {
      displayTask(todo);
    });

  } catch (error) {
    console.error("Error fetching todos:", error);
  }
}


// CREATE - Naya todo MongoDB mein save karna
async function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText === "") return;

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        task: taskText
      })
    });

    const todo = await response.json();

    displayTask(todo);

    input.value = "";

  } catch (error) {
    console.error("Error adding todo:", error);
  }
}


// Todo ko screen par display karna
function displayTask(todo) {
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.innerText = todo.task;

  if (todo.completed) {
    span.classList.add("completed");
  }


  // UPDATE - Todo complete/uncomplete
  span.onclick = async () => {

    const newCompleted = !todo.completed;

    try {
      const response = await fetch(`${API_URL}/${todo._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          task: todo.task,
          completed: newCompleted
        })
      });

      const updatedTodo = await response.json();

      todo.completed = updatedTodo.completed;

      span.classList.toggle("completed");

    } catch (error) {
      console.error("Error updating todo:", error);
    }
  };


  // DELETE - Todo MongoDB se delete karna
  const deleteBtn = document.createElement("button");

  deleteBtn.innerText = "X";

  deleteBtn.onclick = async () => {

    try {
      const response = await fetch(`${API_URL}/${todo._id}`, {
        method: "DELETE"
      });

      if (response.ok) {
        li.remove();
      }

    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };


  li.appendChild(span);
  li.appendChild(deleteBtn);

  document.getElementById("taskList").appendChild(li);
}