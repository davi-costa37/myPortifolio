// ======================================
// EFEITO DIGITAÇÃO
// ======================================

const textos = [
    "Desenvolvedor Java ☕",
    "Desenvolvedor Python 🐍",
    "Desenvolvedor Web 🌐",
    "Estudante de ADS 🎓"
];

let textoIndex = 0;
let caractereIndex = 0;

const typingElement = document.getElementById("typing");

function digitar() {

    if (!typingElement) return;

    if (caractereIndex < textos[textoIndex].length) {

        typingElement.textContent += textos[textoIndex].charAt(caractereIndex);

        caractereIndex++;

        setTimeout(digitar, 80);

    } else {

        setTimeout(apagar, 1500);

    }
}

function apagar() {

    if (caractereIndex > 0) {

        typingElement.textContent =
            textos[textoIndex].substring(0, caractereIndex - 1);

        caractereIndex--;

        setTimeout(apagar, 40);

    } else {

        textoIndex++;

        if (textoIndex >= textos.length) {
            textoIndex = 0;
        }

        setTimeout(digitar, 300);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    digitar();
});


// ======================================
// REVELAR ELEMENTOS AO ROLAR
// ======================================

const elementos = document.querySelectorAll(
    ".card, .skill-card, .stat-card, #sobre, #github"
);

function revelarElementos() {

    const alturaTela = window.innerHeight;

    elementos.forEach((elemento) => {

        const topo = elemento.getBoundingClientRect().top;

        if (topo < alturaTela - 100) {

            elemento.classList.add("mostrar");

        }

    });
}

window.addEventListener("scroll", revelarElementos);

revelarElementos();


// ======================================
// CONTADOR ANIMADO
// ======================================

const contadores = document.querySelectorAll(".stat-card h3");

let contadorExecutado = false;

function iniciarContadores() {

    if (contadorExecutado) return;

    const secao = document.querySelector(".stats");

    if (!secao) return;

    const topo = secao.getBoundingClientRect().top;

    if (topo < window.innerHeight - 100) {

        contadorExecutado = true;

        contadores.forEach((contador) => {

            const textoOriginal = contador.innerText;

            const numero = parseInt(textoOriginal);

            if (isNaN(numero)) return;

            let atual = 0;

            const incremento = Math.ceil(numero / 50);

            const timer = setInterval(() => {

                atual += incremento;

                if (atual >= numero) {

                    contador.innerText = textoOriginal;

                    clearInterval(timer);

                } else {

                    contador.innerText = atual;
                }

            }, 30);

        });

    }
}

window.addEventListener("scroll", iniciarContadores);

iniciarContadores();


// ======================================
// NAVBAR AO ROLAR
// ======================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background =
            "rgba(15,23,42,0.98)";

        header.style.boxShadow =
            "0 5px 20px rgba(0,0,0,.3)";

    } else {

        header.style.background =
            "rgba(15,23,42,0.85)";

        header.style.boxShadow =
            "none";
    }

});


// ======================================
// SCROLL SUAVE MENU
// ======================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e) {

        e.preventDefault();

        const destino = document.querySelector(
            this.getAttribute("href")
        );

        if (destino) {

            destino.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// ======================================
// CURSOR PISCANDO NO TYPING
// ======================================

setInterval(() => {

    if (!typingElement) return;

    typingElement.classList.toggle("cursor");

}, 500);