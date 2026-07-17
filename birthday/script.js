// =============================
// Open Surprise
// =============================
const loader = document.getElementById("loader");
const openBtn = document.getElementById("openBtn");
const music = document.getElementById("bgMusic");

openBtn.addEventListener("click", () => {
    loader.style.display = "none";
    music.play().catch(() => {
        console.log("Music couldn't autoplay.");
    });
});

// =============================
// Love Letter (Typewriter)
// =============================
const message = `My Dearest Juliet ❤️,

Happy Birthday to the most beautiful girl in my life.

Every moment with you has become one of my favorite memories.
Your smile brightens my darkest days, and your love makes my life complete.

Thank you for always being by my side.

On your special day I wish you endless happiness,
good health,
success,
and a lifetime filled with beautiful dreams.

No matter where life takes us,
I promise to love you,
respect you,
support you,
and create countless memories together.

Happy Birthday My Princess ❤️

Forever Yours,
❤️`;

const typing = document.getElementById("typing");

let i = 0;

function typeWriter() {
    if (i < message.length) {
        typing.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 35);
    }
}

window.onload = () => {
    setTimeout(typeWriter, 1000);
};

// =============================
// Anniversary Counter
// =============================
const anniversary = new Date("January 15, 2026 00:00:00");

function updateCounter() {

    const now = new Date();

    const diff = now - anniversary;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);

    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

}

setInterval(updateCounter, 1000);

updateCounter();

// =============================
// Floating Hearts
// =============================
function createHeart() {

    const heart = document.createElement("div");

    heart.className = "floating-heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = Math.random() * 25 + 20 + "px";

    heart.style.animationDuration = Math.random() * 4 + 5 + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);

}

setInterval(createHeart, 300);

// =============================
// Birthday Celebration
// =============================
const celebrateBtn = document.getElementById("celebrateBtn");

celebrateBtnBtn.addEventListener("click", () => {

    confetti({
        particleCount: 250,
        spread: 120,
        origin: { y: 0.6 }
    });

    setTimeout(() => {

        confetti({
            particleCount: 300,
            spread: 180,
            origin: { y: 0.4 }
        });

    }, 800);

    setTimeout(() => {

        confetti({
            particleCount: 400,
            spread: 360
        });

    }, 1600);

    alert("🎂 Happy Birthday My Beautiful Juliet ❤️\n\nI Love You Forever! 🌹");

});

// =============================
// Gallery Animation
// =============================
const images = document.querySelectorAll(".gallery img");

images.forEach((img) => {

    img.addEventListener("click", () => {

        img.style.transform = "scale(1.15)";

        setTimeout(() => {

            img.style.transform = "scale(1)";

        }, 500);

    });

});

// =============================
// Smooth Fade
// =============================
window.addEventListener("scroll", () => {

    const sections = document.querySelectorAll("section");

    sections.forEach(section => {

        const top = section.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {

            section.style.opacity = 1;
            section.style.transform = "translateY(0)";

        }

    });

});