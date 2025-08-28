const body = document.body;
const lightDarkModeButton = document.querySelector(".light-dark-button")
const lightModeImg = document.querySelector(".light-mode")
const darkModeImg = document.querySelector(".dark-mode")
const darkLogo = document.querySelector(".logo")
const lightLogo = document.querySelector(".light-logo")
const limitReached = document.querySelector(".limit-reached")

// HTML ELEMENTS

const headerText = document.querySelector(".header-text")
const textArea = document.querySelector(".text-area")
const checkboxArea = document.querySelector(".checkbox-area")
const inputNumber = document.querySelector(".input-number")
const letterDensity = document.querySelector(".letter-density")
const letter = document.querySelectorAll(".letter")
const seeMore = document.querySelector(".see-more-button")

const noCharacters = document.querySelector(".no-characters")
const letterDensitySection = document.querySelector(".letter-density-section")
const downArrow = document.querySelector(".down-arrow")

// RESULTS

const totalCharacters = document.querySelector(".total-char-numbers")
const wordNumber = document.querySelector(".total-word-count")
const sentenceCount = document.querySelector(".total-sentence-count")

const excludeSpaces = document.querySelector(".exclude-spaces")
const setCharLimit = document.querySelector(".set-char-limit")
const charLimit = document.querySelector(".character-limit")
const readingTIme = document.querySelector(".reading-time-number")

const letterDensityDiv = document.querySelector(".letter-density-div")

lightDarkModeButton.addEventListener('click', themeSwitcher);

function themeSwitcher() {
    body.classList.toggle("light-theme")
    lightModeImg.classList.toggle("hidden")
    darkModeImg.classList.toggle("hidden")
    lightLogo.classList.toggle("hidden")
    darkLogo.classList.toggle("hidden")
}

inputNumber.addEventListener('input', function () {

    this.value = this.value.replace(/\D/g, '');

    if (this.value.length > 3) {
        this.value = this.value.slice(0, 3);
    }
});

excludeSpaces.addEventListener('click', characterCounter);
setCharLimit.addEventListener('click', characterLimit)

function characterCounter() {
    const text = textArea.value.toLowerCase();
    const counts = [];
    let textLength = 0;

    if(excludeSpaces.checked) {
        for (let char of text) {
                if (char !== " ") {
                    textLength++
                    counts[char] = (counts[char] || 0) + 1;
                }
            }
    } else {
        for (let char of text) {
                textLength++
                counts[char] = (counts[char] || 0) + 1;
            }
    }

    const words = text.match(/\b\w+(?:'\w+)?\b/g) || [];
    const filteredWords = words.filter(word => word !== "'");
    const totalWords = filteredWords.length;

    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const totalSentences = sentences.length;

    totalCharacters.innerText = textLength;
    wordNumber.innerText = totalWords;
    sentenceCount.innerText = totalSentences;

    const wpm = 200;
    const readingTimeMinutes = totalWords / wpm;

    const randomSign = document.querySelector(".random-sign")
    randomSign.classList.remove("hidden");
    const roundedTime = Math.ceil(Math.ceil(readingTimeMinutes * 10) / 10);
    readingTIme.innerText = roundedTime;
    if(roundedTime < 2 && roundedTime > 0) {
        const minutes = document.querySelector(".minutes");
        minutes.innerText = "minute"
    } else {
        const minutes = document.querySelector(".minutes");
        minutes.innerText = "minutes"
    }

    if(setCharLimit.checked & textLength > inputNumber.value) {
        limitReached.classList.remove("hidden");
        return;
    } else {
        limitReached.classList.add("hidden")
    }
}

function characterLimit() {
    charLimit.classList.toggle("hidden");
}

textArea.addEventListener('input', characterCounter);
textArea.addEventListener('input', letterDensityCounter);

let letterCount = [];

let densityDiv = '';
let letterSum = 0;
let letterCountNumber = 0;
let letterTotal = 0;
let letterPercent = 0;
let currentLenght = 0;
function letterDensityCounter(e) {
    noCharacters.classList.add("hidden");

    const text = e.target.value.toLowerCase();

    letterCount = [];

    for (const char of text) {
        if (/^[a-zA-Z]$/.test(char)) {
        const lowerChar = char.toLowerCase();

        let entry = letterCount.find(item => item.letter === lowerChar);

        if (entry) {
            entry.count++;
        } else {
            letterCount.push({ letter: lowerChar, count: 1 });
        }
        }
    }
    currentLenght = letterCount.length;

    densityDiv = '';
    letterSum = 0;
    letterCountNumber = 0;
    letterTotal = 0;
    letterPercent = 0;
    letterCount.forEach(item => {
        letterSum += letterCountNumber + item.count;
    });
    densityBars();
    seeMoreFunction();
    if(textArea.value === '') {
        const button = document.querySelector(".see-more-button");

        letterDensityDiv.innerHTML = '';
        noCharacters.classList.remove("hidden");
        button.classList.add("hidden");   
    }
}
function densityBars() {
    letterCount.forEach(item => {
        letterPercent = ((item.count/letterSum)*100).toFixed(2);

        densityDiv += `
            <div class="letter-div data-letter="${item.letter}">
                <span class="letter">${item.letter.toUpperCase()}</span>
                <div class="density-div">
                    <div class="density-bar" style="width: ${letterPercent}%;"></div>
                </div>
                <span class="density-number">${item.count}(${letterPercent}%)</span>
            </div>
        `;
        letterDensityDiv.innerHTML = densityDiv;
    });
}
function seeMoreFunction() {
    const containers = document.querySelectorAll(".letter-density-div");

    containers.forEach((container) => {
            const button = document.querySelector(".see-more-button");
            const span = document.querySelector(".button-span");
            
            if (container.scrollHeight > 210) {
                button.classList.remove("hidden");
            } else if(container.scrollHeight === 200 || container.scrollHeight < 200) {
                button.classList.add("hidden");
                letterDensityDiv.classList.remove("expanded");
                span.innerText = "See More";
                downArrow.classList.remove("get-rotated");
            }  
    })
}

letterDensitySection.addEventListener('click', (e) => {
    if(e.target.closest(".see-more-button")) {
        const span = document.querySelector(".button-span");
        letterDensityDiv.classList.toggle("expanded");
        if(letterDensityDiv.classList.contains("expanded")){
            span.innerText = "See Less";
            downArrow.classList.add("get-rotated");
        } else {
            span.innerText = "See More";
            downArrow.classList.remove("get-rotated");
        }
    }
})