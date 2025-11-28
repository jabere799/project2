const circle = document.querySelector(".circle");
const text = document.getElementById("text");

function breatheAnimation() {
    text.innerText = "شهيق...";
    circle.style.transform = "scale(2)";

    setTimeout(() => {
        text.innerText = "حبس النفس...";
    }, 4000);

    setTimeout(() => {
        text.innerText = "زفير...";
        circle.style.transform = "scale(1)";
    }, 6000);
}

setInterval(breatheAnimation, 10000);

breatheAnimation();
