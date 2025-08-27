
const addTodo = document.querySelector(".add-btn");
const input = document.querySelector(".input-div input");
const todo = document.querySelector(".todo");

let editLi = null; // keep track of li being edited

// create todo
function createTodo() {
  let value = input.value.trim();

  if (!value) {
    alert("add something first");
    return;
  }

  // if we are editing, update the old li instead of creating a new one
  if (editLi) {
    let paragraph = editLi.querySelector("p");
    paragraph.textContent = value;

    // reset
    editLi = null;
    addTodo.innerHTML = `<span class="material-symbols-outlined">add</span>`;
    input.value = "";
    return;
  }

  // create new li
  let li = document.createElement("li");

  li.innerHTML = `
    <div class="todos">
      <input type="checkbox" />
      <p>${value}</p>
    </div>
    <div class="li-btn">
      <button class="edit">
        <span class="material-symbols-outlined">edit</span>
      </button>
      <button class="delete">
        <span class="material-symbols-outlined">delete</span>
      </button>
    </div>
  `;

  todo.appendChild(li);
  input.value = "";

  let checkbox = li.querySelector(".todos input");
  let paragraph = li.querySelector("p");
  let deleteBtn = li.querySelector(".delete");
  let editBtn = li.querySelector(".edit");

  // checkbox line-through
  checkbox.addEventListener("click", function () {
    paragraph.style.textDecoration = checkbox.checked ? "line-through" : "none";
  });

  // delete todo
  deleteBtn.addEventListener("click", function () {
    li.remove();
  });

  // edit todo
  editBtn.addEventListener("click", function () {
    input.value = paragraph.textContent.trim();
    editLi = li; // store current li being edited
    addTodo.innerHTML = `<span class="material-symbols-outlined"> edit </span>`;
  });
}

// add button
addTodo.addEventListener("click", createTodo);

// enter key
input.addEventListener("keyup", (e) => {
  if (e.key === "Enter") createTodo();
});
