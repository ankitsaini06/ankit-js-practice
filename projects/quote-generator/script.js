const quotes = [
     "Honesty is the best policy.",
    "Practice makes a man perfect.",
    "Success is not final, failure is not fatal.",
    "Hard work beats talent.",
    "Believe in yourself.",
    "Dream big and dare to fail."
];

document.body.style.backgroundImage = "url('https://wallpaperaccess.com/full/5218946.jpg')";

    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";

const quoteText = document.getElementById("quotes");
const button = document.getElementById("btn");

button.addEventListener("click",function() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteText.textContent = quotes[randomIndex];
});