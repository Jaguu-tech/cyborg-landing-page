const button = document.getElementById("activate");
const terminal = document.getElementById("terminal");

button.addEventListener("click", () => {
  const messages = [
    "> NEUROX INITIALIZATION...",
    "> CONNECTING NEURAL CORE...",
    "> SYNCHRONIZING BIO-SIGNALS...",
    "> ADAPTIVE SYSTEM ONLINE.",
    "> WELCOME, HUMAN.",
  ];

  terminal.innerHTML = "";

  messages.forEach((message, index) => {
    setTimeout(() => {
      const line = document.createElement("div");
      line.textContent = message;
      terminal.appendChild(line);
    }, index * 500);
  });
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

const cards = document.querySelectorAll(".tech-card");

cards.forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateX = (y - rect.height / 2) / 25;
    const rotateY = (rect.width / 2 - x) / 25;

    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-7px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});
