// Rhyming word database organized by difficulty levels
const rhymingWords = {
    level1: [ // Simple 3-letter words for ages 3-5
        { word: 'cat', rhymes: ['bat', 'hat', 'rat', 'sat', 'mat'] },
        { word: 'dog', rhymes: ['log', 'fog', 'hog', 'jog', 'bog'] },
        { word: 'sun', rhymes: ['run', 'fun', 'bun', 'gun', 'nun'] },
        { word: 'car', rhymes: ['far', 'star', 'jar', 'bar', 'tar'] },
        { word: 'big', rhymes: ['pig', 'dig', 'wig', 'jig', 'rig'] },
        { word: 'top', rhymes: ['hop', 'pop', 'mop', 'cop', 'shop'] },
        { word: 'red', rhymes: ['bed', 'fed', 'led', 'wed', 'head'] },
        { word: 'box', rhymes: ['fox', 'socks', 'blocks', 'rocks', 'locks'] }
    ],
    level2: [ // 4-5 letter words for ages 5-7
        { word: 'tree', rhymes: ['bee', 'see', 'free', 'three', 'key'] },
        { word: 'book', rhymes: ['look', 'cook', 'hook', 'took', 'brook'] },
        { word: 'rain', rhymes: ['train', 'plane', 'brain', 'chain', 'main'] },
        { word: 'moon', rhymes: ['spoon', 'balloon', 'tune', 'June', 'soon'] },
        { word: 'star', rhymes: ['car', 'far', 'jar', 'bar', 'tar'] },
        { word: 'fish', rhymes: ['wish', 'dish', 'swish', 'squish', 'bish'] },
        { word: 'ball', rhymes: ['tall', 'small', 'fall', 'call', 'wall'] },
        { word: 'cake', rhymes: ['make', 'take', 'lake', 'snake', 'rake'] }
    ],
    level3: [ // More complex words for ages 7-9
        { word: 'happy', rhymes: ['snappy', 'scrappy', 'nappy', 'sappy', 'clappy'] },
        { word: 'sleep', rhymes: ['sheep', 'deep', 'keep', 'creep', 'weep'] },
        { word: 'light', rhymes: ['bright', 'night', 'right', 'fight', 'sight'] },
        { word: 'green', rhymes: ['mean', 'clean', 'queen', 'seen', 'teen'] },
        { word: 'house', rhymes: ['mouse', 'blouse', 'spouse', 'grouse', 'louse'] },
        { word: 'school', rhymes: ['cool', 'pool', 'tool', 'fool', 'stool'] },
        { word: 'friend', rhymes: ['end', 'send', 'bend', 'mend', 'tend'] },
        { word: 'music', rhymes: ['magic', 'tragic', 'logic', 'comic', 'epic'] }
    ]
};

// Fun facts about rhyming
const funFacts = [
    "Rhyming helps your brain remember words better! 🧠",
    "Nursery rhymes have been around for hundreds of years! 📚",
    "Rap music uses rhyming to tell stories! 🎤",
    "Poets use rhyming to make their words sound beautiful! ✍️",
    "Rhyming games help you become a better reader! 📖",
    "Many songs use rhyming words in their lyrics! 🎵",
    "Rhyming makes learning new words fun and easy! 😊",
    "You can find rhyming words all around you! 🔍"
];

// Game state
let currentLevel = 1;
let currentWordIndex = 0;
let score = 0;
let currentWords = rhymingWords.level1;
let gameInProgress = false;

// DOM elements
const targetWordElement = document.getElementById('targetWord');
const optionsGrid = document.getElementById('optionsGrid');
const feedbackElement = document.getElementById('feedback');
const nextWordButton = document.getElementById('nextWord');
const hintButton = document.getElementById('hint');
const scoreElement = document.getElementById('score');
const levelElement = document.getElementById('level');
const funFactElement = document.getElementById('funFact');

// Initialize the game
function initGame() {
    updateDisplay();
    showNewWord();
    showRandomFunFact();
    nextWordButton.addEventListener('click', showNewWord);
    hintButton.addEventListener('click', showHint);
}

// Show a new word and options
function showNewWord() {
    if (currentWordIndex >= currentWords.length) {
        currentWordIndex = 0;
        // Increase level if score is high enough
        if (score >= 10 && currentLevel < 3) {
            currentLevel++;
            currentWords = rhymingWords[`level${currentLevel}`];
            showFeedback("🎉 Level Up! Great job!", "correct");
        }
    }

    const currentWordData = currentWords[currentWordIndex];
    targetWordElement.textContent = currentWordData.word;
    
    // Create options (correct rhymes + distractors)
    const options = createOptions(currentWordData);
    displayOptions(options);
    
    gameInProgress = true;
    feedbackElement.textContent = '';
    feedbackElement.className = 'feedback';
}

// Create options with correct rhymes and distractors
function createOptions(currentWordData) {
    const correctRhymes = [...currentWordData.rhymes];
    const distractors = generateDistractors(currentWordData.word);
    
    // Mix correct and incorrect answers
    const allOptions = [...correctRhymes, ...distractors];
    const shuffledOptions = shuffleArray(allOptions);
    
    // Return 6 options (3 correct, 3 incorrect)
    return shuffledOptions.slice(0, 6);
}

// Generate distractors (words that don't rhyme)
function generateDistractors(targetWord) {
    const allWords = [];
    Object.values(rhymingWords).forEach(level => {
        level.forEach(wordData => {
            if (wordData.word !== targetWord) {
                allWords.push(wordData.word);
                allWords.push(...wordData.rhymes);
            }
        });
    });
    
    // Filter out words that might rhyme
    const nonRhymingWords = allWords.filter(word => 
        !doesRhyme(targetWord, word)
    );
    
    return shuffleArray(nonRhymingWords).slice(0, 10);
}

// Simple rhyming detection (end sound matching)
function doesRhyme(word1, word2) {
    if (word1 === word2) return false;
    
    // Get the last 2-3 letters for rhyming check
    const end1 = word1.slice(-3);
    const end2 = word2.slice(-3);
    
    // Check if they end with similar sounds
    return end1 === end2 || 
           (word1.slice(-2) === word2.slice(-2)) ||
           (word1.slice(-1) === word2.slice(-1));
}

// Display options in the grid
function displayOptions(options) {
    optionsGrid.innerHTML = '';
    
    options.forEach(option => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.textContent = option;
        
        optionElement.addEventListener('click', () => {
            if (gameInProgress) {
                checkAnswer(option, options);
            }
        });
        
        optionsGrid.appendChild(optionElement);
    });
}

// Check if the selected answer is correct
function checkAnswer(selectedWord, allOptions) {
    const currentWordData = currentWords[currentWordIndex];
    const isCorrect = currentWordData.rhymes.includes(selectedWord);
    
    // Mark options as correct/incorrect
    allOptions.forEach(option => {
        const optionElement = optionsGrid.querySelector(`[data-word="${option}"]`);
        if (optionElement) {
            if (currentWordData.rhymes.includes(option)) {
                optionElement.classList.add('correct');
            } else if (option === selectedWord) {
                optionElement.classList.add('incorrect');
            }
        }
    });
    
    // Show feedback
    if (isCorrect) {
        score += 10;
        showFeedback("🎉 Correct! Great rhyming!", "correct");
        playCorrectSound();
    } else {
        showFeedback("😔 Try again! Look for words that sound the same at the end!", "incorrect");
        playIncorrectSound();
    }
    
    gameInProgress = false;
    updateDisplay();
}

// Show feedback message
function showFeedback(message, type) {
    feedbackElement.textContent = message;
    feedbackElement.className = `feedback ${type}`;
}

// Show hint
function showHint() {
    const currentWordData = currentWords[currentWordIndex];
    const hint = `Think of words that end with the same sound as "${currentWordData.word}"!`;
    showFeedback(hint, 'correct');
}

// Update score and level display
function updateDisplay() {
    scoreElement.textContent = score;
    levelElement.textContent = currentLevel;
}

// Show random fun fact
function showRandomFunFact() {
    const randomIndex = Math.floor(Math.random() * funFacts.length);
    funFactElement.textContent = funFacts[randomIndex];
    
    // Change fun fact every 30 seconds
    setInterval(() => {
        const newIndex = Math.floor(Math.random() * funFacts.length);
        funFactElement.textContent = funFacts[newIndex];
    }, 30000);
}

// Utility function to shuffle array
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Simple sound effects (using Web Audio API)
function playCorrectSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.setValueAtTime(1000, audioContext.currentTime + 0.1);
        oscillator.frequency.setValueAtTime(1200, audioContext.currentTime + 0.2);
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    } catch (e) {
        // Fallback if audio fails
        console.log('Audio not supported');
    }
}

function playIncorrectSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
        oscillator.frequency.setValueAtTime(150, audioContext.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.2);
    } catch (e) {
        // Fallback if audio fails
        console.log('Audio not supported');
    }
}

// Add data-word attribute to options for better selection
function addDataAttributes() {
    const options = optionsGrid.querySelectorAll('.option');
    options.forEach((option, index) => {
        option.setAttribute('data-word', option.textContent);
    });
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    initGame();
    
    // Add data attributes after options are created
    setTimeout(addDataAttributes, 100);
});

// Add keyboard support for accessibility
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !gameInProgress) {
        showNewWord();
    } else if (e.key === 'h' || e.key === 'H') {
        showHint();
    }
});
