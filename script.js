const btnAbrirCarta = document.getElementById("btnAbrirCarta");
const btnCerrarCarta = document.getElementById("btnCerrarCarta");
const modalCarta = document.getElementById("modalCarta");
const musicaFondo = document.getElementById("musicaFondo");
const fondoCorazones = document.getElementById("fondoCorazones");

function abrirCarta() {
    modalCarta.classList.add("activo");

    musicaFondo.volume = 0.65;

    musicaFondo.play().catch(function () {
        console.log("El navegador bloqueó el audio. Intenta hacer clic nuevamente.");
    });
}

function cerrarCarta() {
    modalCarta.classList.remove("activo");
}

btnAbrirCarta.addEventListener("click", abrirCarta);
btnCerrarCarta.addEventListener("click", cerrarCarta);

window.addEventListener("click", function (event) {
    if (event.target === modalCarta) {
        cerrarCarta();
    }
});

function crearCorazon() {
    const corazon = document.createElement("div");
    corazon.classList.add("corazon");
    corazon.textContent = "❤";

    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.fontSize = Math.random() * 18 + 16 + "px";
    corazon.style.animationDuration = Math.random() * 3 + 4 + "s";

    fondoCorazones.appendChild(corazon);

    setTimeout(function () {
        corazon.remove();
    }, 7000);
}

setInterval(crearCorazon, 350);