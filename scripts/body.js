import { randomText } from "./textbox.js";

document.getElementById("bg-music").volume = 0.1;
let gameState = JSON.parse(localStorage.getItem("gameState"));

if (!gameState.bodyVisited) {
    gameState.bodyVisited = true;
    localStorage.setItem("gameState", JSON.stringify(gameState));

    randomText([
        "...",
        "20-year old Asian male, 165 cm, 65 kg.",
        "Blood type O-.",
        "Let's get this over with.",
        "How could you do this to us?",
        "Finally.",
        "This was a long time coming.",
        "Always hate this part of the job.",
        "Rotting on Earth, rotting in hell.",
        "I thought you didn't want to leave a mess behind?",
        "You've made such a mess.",
    ])
} else {
    randomText([
        "How gruesome.",
        "...",
        "Such a violent end.",
        "The pungent smell gets stronger.",
        "Cold and lifeless.",
        "Rest in peace.",
        "Why did you die?",
        "How did you die?",
        "When did you die?",
        "How did it feel?",
        "Onto the next life.",
        "Curiously, the sheets are spotless.",
        "Another life cut short.",
        "You could've had a better death.",
        "What an ugly way to go.",
        "Inelegant.",
        "What a crude death.",
        "Such a shame.",
        "Death.",
        "Judgement.",
        "What an unecessary death.",
        "You had so much to live for.",
        "So much wasted time.",
        "All those wasted opportunities.",
        "I think I'm going to throw up.",
        "It's a bit much, don't you think?",
        "What a dramatic way to end.",
    ], () => {
        // document.getElementById("bg-music").volume = 0.1;
        // document.getElementById("bg-music").play();
    });
}

const head = document.getElementById("head");
const chest = document.getElementById("chest");
const knife = document.getElementById("knife");

head.addEventListener("click", () => {
    if (!gameState.headClicked) {
        gameState.headClicked = true;
        localStorage.setItem("gameState", JSON.stringify(gameState));
    }

    gameState.observeCount += 1;
    localStorage.setItem("gameState", JSON.stringify(gameState));

    randomText([
        "Hideous.",
        "Not bad.",
        "I can't make out his expression.",
        "Spotless.",
        "Bloody.",
        "Brutalized.",
        "Judging from his face his final moments were quite painful.",
        "...",
        "His eyes are closed.",
        "His eyes are wide open.",
        "He's staring right at me.",
        "His eyes are missing.",
        "His eyes are cold and lifeless.",
        "His glasses are full of cracks.",
        "Somehow, his glasses are still spotless.",
        "A face only a mother could love.",
        "Distended.",
        "Too long.",
        "Too round.",
        "His hair makes him look like an egg.",
        "I can't bear to look.",
        "You don't look like yourself anymore.",
        "Despite everything, it's still you."
    ])
});

chest.addEventListener("click", () => {
    if (!gameState.chestClicked) {
        gameState.chestClicked = true;
        localStorage.setItem("gameState", JSON.stringify(gameState));
    }

    gameState.observeCount += 1;
    localStorage.setItem("gameState", JSON.stringify(gameState));

    randomText([
        "It's missing.",
        "Bloody.",
        "The wound is still fresh.",
        "0 bpm.",
        "Heartless.",
        "Has life troubled you this much?",
        "...",
        "His chest was too tight.",
        "Sloppy work.",
        "Due to his inexperience in cutting himself open, he made a mess everywhere.",
        "I wonder where it ended up?",
        "Not like you needed it anyways.",
        "At least the colors don't clash...",
        "Red goes well with that gaping hole in your chest.",
        "I doubt he did it by himself.",
        "I didn't think he'd actually do it.",
        "Your first instinct always was to run away.",
        "You tried to run away from your problems, but now you've become one for the rest of us.",
        "You and responsibility weren't a great match anyways.",
        "Waste of a good heart.",
        "You were a nice person.",
        "You had the courage to do it but none to take accountability?",
        "Do you really want this to be the legacy you leave behind here?",
        "Oh what's the point I'm talking to a dead body.",
        "Heartwrenching.",
        "At least his heart is in the right place.",
        ["We all yearn for salvation.", "Some just do it with their own hands."],
        "To sustain the Left-Handed Hummingbird's divine battle, blood must be offered.",
        "To protect the Snake-Skirted Mother and thus the fate of this world, blood must be offered.",
        "To prevent the fall of the Fifth Sun and the reign of the Feathered Serpent, blood must be offered.",
        "Rest now, your struggles are over.",
        "I'll get to the bottom of this.",
        "I'll bring whoever did this to you to justice.",
        "What kind of monster would do this to another person?",
        "Why did you do this to yourself?",
    ])
});

knife.addEventListener("click", () => {randomText([
    "Tastes like ketchup.",
    "I'm guessing he used this to do it.",
    "A fruit knife.",
    "This knife is way too small to for what he did.",
    "That must've hurt.",
    "How dramatic.",
    "At least I don't have to find the weapon.",
    "I wonder how he is still holding the knife.",
    "I can't get the knife from his hand.",
    "Morbid.",
    "Oh, a ceramic knife.",
    ""
])})