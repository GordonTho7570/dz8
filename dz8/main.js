const bgInput = document.getElementById("bgColor");
const textInput = document.getElementById("textColor");


const savedBg = localStorage.getItem("bgColor");
const savedText = localStorage.getItem("textColor");

if (savedBg) {
    document.body.style.backgroundColor = savedBg;
    bgInput.value = savedBg;
}

if (savedText) {
    document.body.style.color = savedText;
    textInput.value = savedText;
}


bgInput.addEventListener("input", () => {
    const color = bgInput.value;
    document.body.style.backgroundColor = color;
    localStorage.setItem("bgColor", color);
});


textInput.addEventListener("input", () => {
    const color = textInput.value;
    document.body.style.color = color;
    localStorage.setItem("textColor", color);
});