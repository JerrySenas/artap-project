import { queueText, enterCodes } from "./textbox.js";
import { random } from "./random.js";

let isDone = false;

let gameState = {
    bodyVisited: false,
    headClicked: false,
    chestClicked: false,
    deskVisited: false,
    kickedOut: false,
    observeCount: 0,
}

localStorage.setItem("gameState", JSON.stringify(gameState));

function setDone() { isDone = true; }

queueText([
    "Press 'z', Enter, or Space to advance text.",
    "Click to interact with objects.",
    "Try to access the computer.",
    "Interact with as many objects as you can."
], setDone)

document.addEventListener("keydown", event => {
    if (enterCodes.includes(event.code) && isDone) {
        window.location.href = "/room.html"
    }
});