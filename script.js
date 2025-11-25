let word = ""; // A palavra será definida pelo usuário
let guessedLetters = [];
let wrongGuesses = 0;
let maxWrongGuesses = 6;

// Atualiza a palavra mostrada no jogo
function updateWord() {
    const container = document.getElementById("word-container");
    container.innerHTML = "";

    for (let letter of word) {
        if (guessedLetters.includes(letter)) {
            container.innerHTML += letter + " ";
        } else {
            container.innerHTML += "_ ";
        }
    }
}

// Atualiza letras tentadas
function updateGuesses() {
    document.getElementById("guesses").innerText = guessedLetters.join(", ");
}

// Atualiza imagem da forca
function updateHangman() {
    document.getElementById("hangman-image").src = `${wrongGuesses}.png`;
}

// Define a palavra
function setCustomWord() {
    const input = document.getElementById("custom-word");
    const value = input.value.toLowerCase().trim();

    if (value === "") {
        alert("Digite uma palavra válida!");
        return;
    }

    word = value;
    input.value = "";

    guessedLetters = [];
    wrongGuesses = 0;

    updateWord();
    updateGuesses();
    updateHangman();
    document.getElementById("message").innerText = "";

    alert("Palavra definida! Comece a jogar.");
}

// Jogar letra
function guessLetter() {
    const input = document.getElementById("guess");
    const guess = input.value.toLowerCase();

    if (!guess.match(/[a-zç]/i)) {
        alert("Digite uma letra válida.");
        return;
    }

    if (!word) {
        alert("Defina uma palavra primeiro!");
        return;
    }

    if (!guessedLetters.includes(guess)) {
        guessedLetters.push(guess);

        if (!word.includes(guess)) wrongGuesses++;
    }

    updateWord();
    updateGuesses();
    updateHangman();

    if (word.split("").every(l => guessedLetters.includes(l))) {
        document.getElementById("message").innerText = "Você venceu! 🎉";
    }

    if (wrongGuesses >= maxWrongGuesses) {
        document.getElementById("message").innerText =
            `Você perdeu! A palavra era: ${word}`;
    }

    input.value = "";
}