/*
========================================
SELEÇÃO DOS ELEMENTOS DO DOM
========================================
*/

// Formulário de adicionar tarefa
const addForm = document.querySelector("#add-form");

// Input onde o usuário digita a tarefa
const addInput = document.querySelector("#todo-input");

// Lista principal de tarefas
const todoList = document.querySelector("#todo-list");

// Formulário de edição da tarefa
const editForm = document.querySelector("#edit-form");

// Input usado para editar a tarefa
const editInput = document.querySelector("#edit-input");

// Botão para cancelar a edição
const cancelEditBtn = document.querySelector("#cancel-edit-btn");

/*
========================================
VARIÁVEL GLOBAL
========================================
*/

// Armazena o valor antigo da tarefa
// antes da edição
let oldInputValue;

/*
========================================
FUNÇÃO: CRIAR E SALVAR TAREFA
========================================
*/

const saveTodo = (text) => {

  // Cria a div principal da tarefa
  const todo = document.createElement("div");
  todo.classList.add("todo");

  // Cria o título da tarefa
  const title = document.createElement("h3");
  title.innerText = text;

  // Adiciona o título dentro da div
  todo.appendChild(title);

  /*
  ==============================
  BOTÃO: CONCLUIR TAREFA
  ==============================
  */

  const doneBtn = document.createElement("button");

  // Classe usada para identificar o botão
  doneBtn.classList.add("finish-todo");

  // Ícone do Font Awesome
  doneBtn.innerHTML = '<i class="fa-solid fa-check"></i>';

  // Adiciona botão na tarefa
  todo.appendChild(doneBtn);

  /*
  ==============================
  BOTÃO: EDITAR TAREFA
  ==============================
  */

  const editBtn = document.createElement("button");

  editBtn.classList.add("edit-todo");

  editBtn.innerHTML = '<i class="fa-solid fa-pen"></i>';

  todo.appendChild(editBtn);

  /*
  ==============================
  BOTÃO: REMOVER TAREFA
  ==============================
  */

  const deleteBtn = document.createElement("button");

  deleteBtn.classList.add("remove-todo");

  deleteBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';

  todo.appendChild(deleteBtn);

  /*
  ==============================
  ADICIONA A TAREFA NA LISTA
  ==============================
  */

  todoList.appendChild(todo);

  /*
  ==============================
  LIMPA O INPUT
  ==============================
  */

  addInput.value = "";

  // Retorna o foco para o input
  addInput.focus();
};

/*
========================================
FUNÇÃO: ATUALIZAR TAREFA
========================================
*/

const updateTodo = (text) => {

  // Seleciona todas as tarefas
  const todos = document.querySelectorAll(".todo");

  // Percorre todas as tarefas
  todos.forEach((todo) => {

    // Seleciona o título da tarefa
    let todoTitle = todo.querySelector("h3");

    /*
    Verifica se o título atual
    é igual ao valor antigo
    */
    if (todoTitle.innerText === oldInputValue) {

      // Atualiza o texto da tarefa
      todoTitle.innerText = text;
    }
  });
};

/*
========================================
FUNÇÃO: MOSTRAR/OCULTAR FORMULÁRIOS
========================================
*/

const toggleForms = () => {

  // Mostra/oculta formulário de edição
  editForm.classList.toggle("hide");

  // Mostra/oculta lista de tarefas
  todoList.classList.toggle("hide");

  // Mostra/oculta formulário principal
  addForm.classList.toggle("hide");
};

/*
========================================
EVENTO: ADICIONAR TAREFA
========================================
*/

addForm.addEventListener("submit", (e) => {

  // Impede o recarregamento da página
  e.preventDefault();

  // Captura valor digitado
  const inputValue = addInput.value;

  // Verifica se existe texto
  if (inputValue) {

    // Salva a nova tarefa
    saveTodo(inputValue);
  }
});

/*
========================================
EVENTO: CLIQUES NOS BOTÕES
========================================
*/

document.addEventListener("click", (e) => {

  /*
  closest("button")
  garante que o clique funcione
  mesmo clicando no ícone <i>
  */
  const targetElement = e.target.closest("button");

  // Se não houver botão, encerra
  if (!targetElement) return;

  /*
  Seleciona a div pai da tarefa
  */
  const parentElement = targetElement.closest(".todo");

  let todoTitle;

  /*
  Captura o título da tarefa
  */
  if (parentElement && parentElement.querySelector("h3")) {

    todoTitle = parentElement.querySelector("h3").innerText;
  }

  /*
  ==============================
  CONCLUIR TAREFA
  ==============================
  */

  if (targetElement.classList.contains("finish-todo")) {

    // Adiciona/remove classe "done"
    parentElement.classList.toggle("done");
  }

  /*
  ==============================
  REMOVER TAREFA
  ==============================
  */

  if (targetElement.classList.contains("remove-todo")) {

    // Remove a tarefa
    parentElement.remove();
  }

  /*
  ==============================
  EDITAR TAREFA
  ==============================
  */

  if (targetElement.classList.contains("edit-todo")) {

    // Alterna os formulários
    toggleForms();

    // Preenche input de edição
    editInput.value = todoTitle;

    // Salva valor antigo
    oldInputValue = todoTitle;
  }
});

/*
========================================
EVENTO: CANCELAR EDIÇÃO
========================================
*/

cancelEditBtn.addEventListener("click", (e) => {

  // Impede comportamento padrão
  e.preventDefault();

  // Retorna para tela principal
  toggleForms();
});

/*
========================================
EVENTO: SALVAR EDIÇÃO
========================================
*/

editForm.addEventListener("submit", (e) => {

  // Impede reload da página
  e.preventDefault();

  // Captura novo texto digitado
  const editInputValue = editInput.value;

  // Verifica se existe texto
  if (editInputValue) {

    // Atualiza tarefa
    updateTodo(editInputValue);
  }

  // Volta para tela principal
  toggleForms();
});