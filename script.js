/*===== ícone de alternância da barra de navegação =====*/
let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
  menuIcon.classList.toggle("bx-x");
  navbar.classList.toggle("active");
};

/*===== link ativo de seções de rolagem =====*/
let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {
  sections.forEach((sec) => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        document
          .querySelector("header nav a[href*=" + id + "]")
          .classList.add("active");
      });
    }
  });
  /*======barra de navegação fixa=======*/
  let header = document.querySelector("header");

  header.classList.toggle("sticky", window.scrollY > 100);

  /*======Remover ícone de taggle e barra de navegação ao clicar no link da barra de navegação (rolagem)=======*/
  menuIcon.classList.remove("bx-x");
  navbar.classList.remove("active");
};

/*====== revelação de rolagem =======*/
ScrollReveal({
  // reset: true,
  distance: "80px",
  duration: 2000,
  delay: 200,
});

sr.reveal(
  ".inicio-img, .servicos-container, .vitrine-card, .contato-info, .contato-formulario",
  { origin: "bottom", interval: 150 },
);

ScrollReveal().reveal(".home-content, .heading", { origin: "top" });
ScrollReveal().reveal(
  ".home-img, .serviços-container, .portfolio-box, .contato form",
  { origin: "bottom" },
);
ScrollReveal().reveal(".home-content h1, .sobre-img", { origin: "left" });
ScrollReveal().reveal(".home-content p, .sobre-content", { origin: "right" });

const typed = new Typed(".multiple-text", {
  strings: ["Desenvolvedor frontend"],
  typeSpeed: 100,
  backSpeed: 100,
  backDelay: 1000,
  loop: true,
});

// ====== Ajuste do ScrollReveal para bater com suas classes HTML ======
ScrollReveal().reveal(".inicio-content, .heading", { origin: "top" });
ScrollReveal().reveal(
  ".inicio-img, .serviços-container, .portfolio-box, .contato-info, .contato-formulario",
  { origin: "bottom" },
);
ScrollReveal().reveal(".inicio-content h1, .sobre-img", { origin: "left" });
ScrollReveal().reveal(".inicio-content p, .sobre-content", { origin: "right" });

/* ====== CARROSSEL 3D LOGIC ====== */
const carousel = document.querySelector(".carousel");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");

let currentAngle = 0;
const angleStep = 90; // 360 graus / 4 cards = 90 graus por passo

// Função para atualizar a rotação do carrossel
function rotateCarousel() {
  carousel.style.transform = `rotateY(${currentAngle}deg)`;
}

// Eventos de clique nas setas
nextBtn.addEventListener("click", () => {
  currentAngle -= angleStep;
  rotateCarousel();
});

prevBtn.addEventListener("click", () => {
  currentAngle += angleStep;
  rotateCarousel();
});

// Autoplay (opcional - roda a cada 4 segundos)
let autoRotate = setInterval(() => {
  currentAngle -= angleStep;
  rotateCarousel();
}, 4000);

// Pausa o autoplay se o usuário passar o mouse por cima
const carouselContainer = document.querySelector(".carousel-container");

carouselContainer.addEventListener("mouseenter", () => {
  clearInterval(autoRotate);
});

carouselContainer.addEventListener("mouseleave", () => {
  autoRotate = setInterval(() => {
    currentAngle -= angleStep;
    rotateCarousel();
  }, 4000);
});
