// Interações leves do site Projeto Acolher
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");
    });
  });
}

// Demonstração de envio: não existe backend conectado.
function handleDemoForm(formId, message) {
  const form = document.getElementById(formId);
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const feedback = form.querySelector(".form-feedback");
    if (feedback) {
      feedback.textContent = message;
    }
    form.reset();
  });
}

handleDemoForm("volunteer-form", "Obrigado pelo interesse! Para receber inscrições, conecte este formulário a um serviço de envio.");
handleDemoForm("contact-form", "Mensagem preparada! Para receber mensagens, conecte este formulário a um serviço de envio.");

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
