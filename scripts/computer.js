import { choose } from "./random.js";

let gameState = JSON.parse(localStorage.getItem("gameState"));
if (
    !gameState.bodyVisited ||
    !gameState.headClicked ||
    !gameState.chestClicked ||
    !gameState.deskVisited ||
    gameState.observeCount < 20
) {
    window.location.href = "/room.html";
}

document.querySelectorAll('.flip-card').forEach(card => {
    card.addEventListener('click', () => {
        card.classList.toggle('flipped');
    });
});

const VIDEO_IDS = ['Uoox9fpmDP0', 'TjMVHfhPao0', 'yT-N525Xzgo', 'E4kcWPLtBFM', '6ObvFPLk8eI', 'smFp0sksH84', 'k49I5m1J6Is', 'Ra9WGW0_eBY', 'YUxQqCtGIFc', 'GZDW7WglFVQ', 'cPCLFtxpadE', 'gUuui39EUUU', 'PdWzEaT80ZM', 'lG80VJasc6U', 'aA0VhVJg2pU', 'cBPNGzq3aTk', '5vBGOrI6yBk', '-AY4CHQNG3Q', 'SqZNMvIEHhs', 'wCUTpATg-eE', 'HwS0fKWg8F4', 'OVW6n1Nn2OQ', 'hOlvVWrbeaM', '1Y1sPqwKOsM', 'F46r-_jPPHY', 'DmmYAX8Phig', 'ljUtuoFt-8c', 'nu3Eg2O4vzs', 'CSvFpBOe8eY', '9tLAV3jnK54', 'EipCk8N_MdU', 'D4O8Q8Gx6OI', 'oY5207c7rqo', 'YRD-BYJ03QY', 'YUycq06i2So', '2WVeRHwmQZc', '2o7j-8CiuzA', '34lgQxleoY8', 'SVz63DALQYM', 'FZ1ZcRS6EIY', 'C6CCYX2glIk', 'np1g2QmM0mg', 'AyyV__AecwE', '5r7yMqKH8JM', '0J3x-C3nRTQ', 'ekBxpwqJvJc', '5qH2A5UXSds', 'D90AOhojK3M', 'c7apuNjIRe0', 'Tvi0aAnlPM0', 'WOy1OMdpT1k', '7ID2GNUsPE0', 'U43iRKuJ3CI', 'd9E8Y04zWSU', 'fy2Hb0O_uVw', 'S5f6u8Z3txg', '9SY9-4SphXg', 'ye5v9mOkDh8', 'hXzPxBhhmY8', 'HboQUmDY0To', 'Wv6cN-y6ps4', '3FHkzW8FVdQ', 'lwL67iK5DUo', 'UxM5UgpXYM4', 'y2isEHCCnng', 'PoGvzfuWICU', 'ObUrwpjQa5s', 'cb5itOZ-pjw', '2ZBtPf7FOoM', '2IqL8u36ihw', 'zpu9V9lUVhw', 'Qp3b-RXtz4w', 'x1UsJ2Znjk0', 'I8sUC-dsW8A', 'BTnnaczC84k', 'MRO2gFIDB0U', 'adXq9ChdKiA', '2yg_PJtjKy4', '05BQgX51i-M', 'M4fXr06g3mo', 'QB6fOSPSKyM', 'O9eHRiaTuL4', 'I15sK7dNMOM', 'NTrm_idbhUk', 'V5QukAC-jqE', 'iywaBOMvYLI', 'm4L20t8Dvlg', '1xD2ItImFEU', 'Y45oADjAAuQ', 'QwyZ1gOhU_o', '-s3pZTbS724', 'GkPna4xPJmE', 'kD4_Lgryk64', 'HUnnxRicDwM', 'wPAjvd0Co-Q', 'uMuXRBuMCxQ', 'fc_UryVAfeA', 'jKJaA1HCkmw', 'n-gZAn-2PcQ', 'UvEzFW_pH1g', 'iOvYGQtFBNM', 'xtxjm7ciwmc', '4JkIs37a2JE', 'RtTYQuO1j6w', 'o6zvgL4sY18', 'slVPS_VJqhs', 'Qz8sICtjD9w', 'Eek6Q8J_tlo', 'Mr_uHJPUlO8', '7bxHOoJ7mz0', 'vAHr7KkFfYA', 'xXk3g9HgRW8', 'riimzCA89bA', 'xLu_r5FWAIo', 'cm3Lm4ftDwc', 'BXsFnVQverk', 'ibzqglZNyyk', 'piC2aqNCo7A', 'j9_kipYRfd4', 'xRawM52z0X8', 'QU9lEU_7qw8', '45c0FrZbXQs', 'j77oLoI8JFc', 'r6cXfBnxHI4', 'nQdkht3dmG0', 'RZUvfUiQuWQ', 'bGJJ4V68DAs', 'qkRsnh4K1Vg', 'JK_hBk2f01k', 'zD94k4XX__o', '9kSYrcuhhZA', '4IMsI0R5qPw', 'NlP32xTveGg', 'C_ix8WeJ9R4', 'HqmpIQ9l-uA', 'j9Sn1nFGQQ8', 'dsuJZx24V_A', 'ujjQ4TEb83k', 'aFKIUS4BDRc', 'bErQyBqi8zI', 'nMU0MqDVoPI', 'SYn5osUR5pE', 'hk9k5mLluGY', '5h_mxY1At7E', 'KSq5wxw9-9Q', 'kkUWlcjmOew', 'iTe65iEt1Pc', 'TIo3MD2ubFc', '-H4eVXJLZUw', '5vyT2qDmFhE', 'r1cNLuWP7O4', 'f1D13dsSHc4', 'OlpooGWtKRY', 'xbAm02UrCeg', 'CUGkTrJXNfI', 'vdHPGZRWtSA', 'IpzB-lqfwNM', 'Eesynd-2to0', 'y_ahq3xXwzM', 'kh4In2OpfQI', 'ZPdk5GaIDjo', 'RvDt_KtOzbc', 'IF4SnqoNa6s', 'o4ne1Xzp8m8', 'QwxhUlbEcf0', 'X2goYUJpq9k', '5ak3ldMqzCw', 'fNvFT6lSkYk', 'MXiYWbMEttQ', 'AKffZySqQts', 'HOz-9FzIDf0', 'y7fu_nNQAEQ', '9HOjZnlDxLY', 'UixvDKIhDU8', 'osjGETiUlE8', 'ovTiSA9T-RU', 'j2311FZWoFQ']
const CARD_URLS = [
    "assets/img/tarot/00-fool.webp",
    "assets/img/tarot/01-magician.webp",
    "assets/img/tarot/02-high-priestess.webp",
    "assets/img/tarot/03-empress.webp",
    "assets/img/tarot/04-emperor.webp",
    "assets/img/tarot/05-hierophant.webp",
    "assets/img/tarot/06-lovers.webp",
    "assets/img/tarot/07-chariot.webp",
    "assets/img/tarot/08-strength.webp",
    "assets/img/tarot/09-hermit.webp",
    "assets/img/tarot/10-fortune.webp",
    "assets/img/tarot/11-justice.webp",
    "assets/img/tarot/12-hanged.webp",
    "assets/img/tarot/13-death.webp",
    "assets/img/tarot/14-temperance.webp",
    "assets/img/tarot/15-devil.webp",
    "assets/img/tarot/16-tower.webp",
    "assets/img/tarot/17-star.webp",
    "assets/img/tarot/18-moon.webp",
    "assets/img/tarot/19-sun.webp",
    "assets/img/tarot/20-judgement.webp",
    "assets/img/tarot/21-world.webp",
    'https://svgdb.me/assets/fullart/1173410100.png', 'https://svgdb.me/assets/fullart/1173410101.png', 'https://svgdb.me/assets/fullart/7167410100.png', 'https://svgdb.me/assets/fullart/7167410101.png', 'https://svgdb.me/assets/fullart/1171410100.png', 'https://svgdb.me/assets/fullart/1171410101.png', 'https://svgdb.me/assets/fullart/9002410700.png', 'https://svgdb.me/assets/fullart/9002410701.png', 'https://svgdb.me/assets/fullart/1178410100.png', 'https://svgdb.me/assets/fullart/1178410101.png', 'https://svgdb.me/assets/fullart/1175410100.png', 'https://svgdb.me/assets/fullart/1175410101.png', 'https://svgdb.me/assets/fullart/1176410100.png', 'https://svgdb.me/assets/fullart/1176410101.png', 'https://svgdb.me/assets/fullart/1174410100.png', 'https://svgdb.me/assets/fullart/1174410101.png', 'https://svgdb.me/assets/fullart/1230410100.png', 'https://svgdb.me/assets/fullart/1230410101.png', 'https://svgdb.me/assets/fullart/7187410200.png', 'https://svgdb.me/assets/fullart/7187410201.png', 'https://svgdb.me/assets/fullart/1247410100.png', 'https://svgdb.me/assets/fullart/1247410101.png', 'https://svgdb.me/assets/fullart/1188410200.png', 'https://svgdb.me/assets/fullart/1188410201.png'
]

function pickRandom(arr, n) {
    const copy = [...arr];
    const picked = [];
    for (let i = 0; i < n && copy.length; i++) {
        const idx = Math.floor(Math.random() * copy.length);
        picked.push(copy.splice(idx, 1)[0]);
    }
    return picked;
}

function reroll() {
    document.querySelectorAll('.flip-card').forEach(card => {
        card.classList.remove('flipped');
    });

    const cards = document.querySelectorAll('.flip-card');
    const five = pickRandom(CARD_URLS, 5);
    cards.forEach((card, i) => {
        card.querySelector('.flip-card-back').style.backgroundImage = `url(${five[i]})`;
    });

    const videoId = choose(VIDEO_IDS);
    const iframe = document.getElementById('music');
    iframe.src = `https://www.youtube.com/embed/${videoId}?rel=0`;
}

const button = document.getElementById("reroll");
button.addEventListener("click", reroll);

reroll()