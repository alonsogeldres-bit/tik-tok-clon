const tiempos = document.querySelectorAll(".tiempos span");
const duracionActual = document.getElementById("duracionActual");

tiempos.forEach(tiempo => {

    tiempo.addEventListener("click", () => {

        tiempos.forEach(t => {
            t.classList.remove("activo");
        });

        tiempo.classList.add("activo");

        duracionActual.textContent =
        "Duración seleccionada: " +
        tiempo.textContent;

    });

});

document.querySelector(".volver")
.addEventListener("click", () => {
    history.back();
});