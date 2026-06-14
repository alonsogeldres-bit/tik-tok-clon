const slides = document.querySelectorAll(".slide");

const observer = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            console.log("Mostrando:", entrada.target.textContent);
        }
    });
}, { threshold: 0.8 });

document.querySelectorAll(".like-button").forEach(button => {
    button.addEventListener("click", () => {
        button.classList.toggle("liked");
    });
});

document.querySelectorAll(".save-button").forEach(button => {
    button.addEventListener("click", () => {
        button.classList.toggle("saved");
    });
});
