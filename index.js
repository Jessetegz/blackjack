let cards = []
let sum = 0
let hasBlackJack = false
let isAlive = false
let message = ""

let messageEl = document.getElementById("message-el")
let sumEl = document.getElementById("sum-el")
let cardEl = document.getElementById("card-el")

let playerName = prompt("Please enter your name: ")
let player = {
    name: playerName ? playerName.charAt(0).toUpperCase() + playerName.slice(1).toLowerCase() : "Player",
    chips: 120
}

let playerEl = document.getElementById("player-el")
playerEl.textContent = `${player.name}: $${player.chips}`

function startGame() {
    playerEl.textContent = `${player.name}: $${player.chips}`
    hasBlackJack = false
    isAlive = true
    let firstCard = getRandomCard()
    let secondCard = getRandomCard()
    cards = [firstCard, secondCard]
    sum = firstCard + secondCard

    document.getElementById("start-btn").style.display = "none"
    document.getElementById("new-card-btn").style.display = "inline-block"

    renderGame()
}

function renderGame() {
    cardEl.textContent = "Cards: " + cards.join(", ")
    sumEl.textContent = `Sum: ${sum}`

    if (sum <= 20) {
        message = "Do you want to draw a new card?"
    } else if (sum === 21) {
        message = "Wohoo! You've got Blackjack!"
        hasBlackJack = true
        player.chips += 20
        playerEl.textContent = `${player.name}: $${player.chips}`
        toggleButtons()
    } else {
        message = "You're out of the game!"
        isAlive = false
        player.chips -= 10
        playerEl.textContent = `${player.name}: $${player.chips}`
        toggleButtons()
    }
    
    messageEl.textContent = message
    playerEl.textContent = `${player.name}: $${player.chips}`
    toggleButtons()
}

function getRandomCard() {
    let randomNumber = Math.floor(Math.random() * 13) + 1
    if (randomNumber === 1) return 11
    if (randomNumber > 10) return 10
    return randomNumber
}

function newCard() {
    if (isAlive && !hasBlackJack) {
        let card = getRandomCard()
        sum += card
        cards.push(card)
        renderGame()
    }
}

function resetGame() {
    cards = []
    sum = 0
    hasBlackJack = false
    isAlive = false

    messageEl.textContent = "Want to play another round?"
    sumEl.textContent = "Sum: "
    cardEl.textContent = "Cards: "

    document.getElementById("start-btn").style.display = "inline-block"
    document.getElementById("new-card-btn").style.display = "none"
    document.getElementById("reset-btn").style.display = "none"
}

function toggleButtons() {
    let startBtn = document.getElementById("start-btn")
    let newCardBtn = document.getElementById("new-card-btn")
    let resetBtn = document.getElementById("reset-btn")

    if (isAlive === false  || hasBlackJack === true) {
        newCardBtn.style.display = "none"
        resetBtn.style.display = "inline-block"
        startBtn.style.display = "none"
    } 
    if (player.chips <= 0) {
        newCardBtn.style.display = "none"
        resetBtn.style.display = "none"
        startBtn.style.display = "none"
        messageEl.textContent = "You're broke! Refresh to beg for more money."
    }
}