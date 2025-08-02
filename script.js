const slides = document.querySelectorAll(".slide");
let angle = 0;

setInterval(() => {
  angle += 45;
  slides.forEach((slide, i) => {
    slide.style.transform = `rotateY(${i * 45 - angle}deg) translateZ(400px)`;
  });
}, 3000);
