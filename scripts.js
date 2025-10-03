document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("theme-toggle");
  const body = document.body;

  // ---------- Scroll Suave ----------
  const menuLinks = document.querySelectorAll(".navbar a");
  menuLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 60,
          behavior: "smooth"
        });
      }
    });
  });

  // ---------- Clique nos Cards ----------
  const projectCards = document.querySelectorAll(".card");
  projectCards.forEach(card => {
    card.addEventListener("click", () => {
      // Remove destaque de todos os cards
      projectCards.forEach(c => c.classList.remove("active-card"));

      // Adiciona destaque no card clicado
      card.classList.add("active-card");

      // Mensagem opcional
      const titulo = card.querySelector("h3");
      if (titulo) {
        alert(`📌 Você clicou no projeto: ${titulo.textContent}`);
      }
    });
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll('.projects .card');
  const container = document.getElementById('projeto-container');

  cards.forEach(card => {
    const botao = card.querySelector('.ler-mais');
    botao.addEventListener('click', () => {
      const link = card.getAttribute('data-link');
      if (link) {
        container.innerHTML = `<iframe src="${link}" style="width:100%; height:600px; border:none;"></iframe>`;
      }
    });
  });
});