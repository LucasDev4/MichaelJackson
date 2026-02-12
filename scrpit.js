gsap.registerPlugin(ScrollTrigger);

/* =========================
   HERO — ENTRADA
========================= */
gsap.fromTo(".hero-container h1",
    { opacity: 0, y: -180 },
    {
        opacity: 1,
        y: 0,
        duration: 1.6,
        ease: "power4.out"
    }
);

gsap.fromTo(".hero-container img",
    { opacity: 0, y: 80 },
    {
        opacity: 1,
        y: 0,
        duration: 1.6,
        ease: "power4.out",
        delay: 0.4
    }
);

/* =========================
   HERO — PIN + TEXTO CURVO
========================= */
gsap.timeline({
    scrollTrigger: {
        trigger: "header",
        start: "top top",
        end: "+=650",      // scroll mais longo
        scrub: 1.2,        // suaviza o pin
        pin: true
    }
})
.to(".hero-title", {
    opacity: 1,
    scale: 1
})
.to(".hero-title", {
    y: 180
});

/* =========================
   HISTORY — ENTRADA DA ESQUERDA
========================= */
gsap.from(
    ".container-history img:first-child, .outra-parte h2, .outra-parte h3",
    {
        x: -90,
        opacity: 0,
        duration: 3,
        ease: "power3.out",
        stagger: 0.45,
        scrollTrigger: {
            trigger: ".container-history",
            start: "top 70%",
            end: "top 35%",
            scrub: 1.5
        }
    }
);

/* =========================
   HISTORY — TROCA DE IMAGENS (PIN)
========================= */
const images = [
    "./imagens/outro.jpg",
    "./imagens/OutroJackson.jpg",
    "./imagens/micha2.jpg"
];

const img = document.querySelector(".history-image");

if (img) {
    const imageTl = gsap.timeline({
        scrollTrigger: {
            trigger: ".container-history",
            start: "top top",
            end: "+=" + images.length * 550, // scroll mais longo
            scrub: 1.4,
            pin: true
        }
    });

    images.forEach(src => {
        imageTl
            .to(img, {
                x: -220,
                opacity: 0,
                duration: 0.6,
                ease: "power2.inOut",
                onComplete: () => (img.src = src)
            })
            .fromTo(
                img,
                { x: 220, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.6, ease: "power2.inOut" }
            );
    });
}

/* =========================
   FOOTER — ASSINATURA
========================= */
const signature = document.querySelector(".signature");

const letters = signature.textContent.split("");
signature.textContent = "";

letters.forEach(letter => {
    const span = document.createElement("span");
    span.textContent = letter === " " ? "\u00A0" : letter;
    signature.appendChild(span);
});

gsap.fromTo(
    ".signature span",
    { opacity: 0, y: 18 },
    {
        opacity: 1,
        y: 0,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: {
            trigger: "#legacy",
            start: "top 75%",
            end: "top 25%",
            scrub: 1.3
        }
    }
);

/* =========================
   PLAYER DE MÚSICA
========================= */
const botoes = document.querySelectorAll(".btnMusica");

botoes.forEach((botao) => {
    const audio = botao.nextElementSibling;
    const img = botao.querySelector(".img");

    botao.addEventListener("click", () => {
        document.querySelectorAll(".musica").forEach(a => {
            if (a !== audio) a.pause();
        });

        if (audio.paused) {
            audio.play();
            img.src = "./imagens/pause.png";
        } else {
            audio.pause();
            img.src = "./imagens/play.png";
        }
    });
});
