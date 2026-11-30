import { queueText, randomText } from "./textbox.js";

document.getElementById("bg-music").volume = 0.1;
let gameState = JSON.parse(localStorage.getItem("gameState"));

if (!gameState.deskVisited) {
    gameState.deskVisited = true;
    localStorage.setItem("gameState", JSON.stringify(gameState));
}

randomText([
    "...",
], () => {
    document.getElementById("bg-music").volume = 0.1;
    document.getElementById("bg-music").play();
});

const computer = document.getElementById("computer");
computer.addEventListener("click", () => {
    let gameState = JSON.parse(localStorage.getItem("gameState"));
    if (
        !gameState.bodyVisited ||
        !gameState.headClicked ||
        !gameState.chestClicked ||
        !gameState.deskVisited ||
        gameState.observeCount < 20
    ) {
        queueText("The computer won't turn on.")
    } else {
        window.location.href = "/computer.html";
    }
})


const fan = document.getElementById("fan");
const cube = document.getElementById("cube");
const inhaler = document.getElementById("inhaler");
const poster = document.getElementById("poster");
const printer = document.getElementById("printer");
const calendar = document.getElementById("calendar");
const rose = document.getElementById("rose");
const merch = document.getElementById("merch");
const lunar = document.getElementById("lunar");
const blood = document.getElementById("blood");

fan.addEventListener("click", () => {randomText([
    "An overused fan.",
    "The frame is dented.",
    "It's warm to the touch.",
    "It won't turn on."
])});

cube.addEventListener("click", () => {randomText([
    "Never got below 40 seconds.",
    "It's hard to turn the cube. I wonder how old this is?",
    "Looks like a cheap knockoff."
])});
inhaler.addEventListener("click", () => {randomText([
    "It's empty.",
    "The smell of menthol still lingers on it.",
    "\"VICKS Inhaler:Clears stuffy nose due to colds.\"",
    "\"For external use only.\""
])});
poster.addEventListener("click", () => {
    gameState.observeCount += 1;
    localStorage.setItem("gameState", JSON.stringify(gameState));

    randomText([
        "He's in there somewhere.",
        "Could've had a more interesting poster here.",
        "\"Thank you for the best summer ever!\"",
        "\"Let your light so shine before men, that they may see your good works and glorify your Father in heaven.\"",
        "The faces are difficult to make out.",
        "...",
        "For inspiration, perhaps?",
        "Sometimes, trying to decorating a bland room makes it even blander.",
        "I wonder if they know what happened to their late classmate.",
    ])
});

calendar.addEventListener("click", () => {randomText([
    "November 24."
])});

rose.addEventListener("click", () => {randomText([
    "A blue rose.",
    "Dusty, like everything in this room.",
    "A paper rose taped to a wooden stick.",
    "A gift.",
    "A gift that wasn't repaid.",
    "Isn't there a better place to display this?",
    "What's this for anyways?",
    "Sometimes, trying to decorating a bland room makes it even blander.",
    "We can always take, but never give.",
])});

merch.addEventListener("click", () => {
    gameState.observeCount += 1;
    localStorage.setItem("gameState", JSON.stringify(gameState));
    
    randomText([
        "An empty bottle of chewing gum.",
        "A dusty dictionary.",
        "An unused pad of paper.",
        "A taped-together mess of a thesis project.",
        "Unused fragrances.",
        "Gifted plushes.",
        "A lamp from a birthday party.",
        "Fresh shuttlecocks.",
        "A speaker bought at the impulse of another.",
        "A memento from an island.",
        "A figurine that somehow survived until now.",
        "An acrylic stand of some anime character.",
        "A flimsy figurine of a robot."
    ])
});

lunar.addEventListener("click", () => {randomText([
    "October 4."
])});
blood.addEventListener("click", () => {randomText(["Tastes like blood."])});