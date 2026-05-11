// selecionar elementos
const root = document.documentElement;
const btn = document.getElementById("btnTema");

// tema dark
btn.addEventListener("click", () => {
  const claro = root.getAttribute("data-tema") === "claro";

  if (claro) {
    root.removeAttribute("data-tema");
  } else {
    root.setAttribute("data-tema", "claro");
  }
});

const formulario = document.querySelector(".contato_form");

const nome = formulario.querySelector('input[type="text"]');
const email = formulario.querySelector('input[type="email"]');
const mensagem = formulario.querySelector("textarea");

formulario.addEventListener("submit", (event) => {
  event.preventDefault();

  const nomeValor = nome.value.trim();
  const emailValor = email.value.trim();
  const mensagemValor = mensagem.value.trim();

  if (nomeValor.length < 3) {
    alert("O nome precisa ter pelo menos 3 caracteres.");
    nome.focus();
    return;
  }

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!regexEmail.test(emailValor)) {
    alert("Digite um email válido.");
    email.focus();
    return;
  }

  if (mensagemValor.length < 10) {
    alert("A mensagem precisa ter pelo menos 10 caracteres.");
    mensagem.focus();
    return;
  }

  alert("Mensagem enviada com sucesso!");

  formulario.reset();
});

const elementosReveal = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    threshold: 0.2,
  },
);

elementosReveal.forEach((elemento) => {
  observer.observe(elemento);
});
