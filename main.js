const formatSelect = document.getElementById("format");
const toneSelect = document.getElementById("tone");
const button = document.getElementById("generateBtn");
const palette = document.getElementById("palette");

function randomRgb(tone) {
    let min = 0;
    let max = 255;

    if(tone === "light") {
        min = 150;
        max = 255;
    } 

    if(tone === "dark") {
        min = 0;
        max = 125;
    }

    const r = Math.floor(min + Math.random() * (max - min + 1));
    const g = Math.floor(min + Math.random() * (max - min + 1));
    const b = Math.floor(min + Math.random() * (max - min + 1));

    return {r, g, b};
}

function rgbToHex(r,g,b) {
    return "#" + [r,g,b].map(x => x.toString(16).padStart(2, "0")).join("");
}

function generatePalette() {
    palette.textContent = "";

    for(let i = 0; i < 5; i++) {
        const {r, g, b} = randomRgb(toneSelect.value);
        let color = `rgb(${r}, ${g}, ${b})`;

        if(formatSelect.value === "hex") {
            color = rgbToHex(r,g,b);
        }

        const div = document.createElement('div');
        div.classList.add('innerPalette');
        div.style.backgroundColor = color;
        div.textContent = color;

        palette.append(div);
    }
}

button.addEventListener('click', generatePalette);

generatePalette();