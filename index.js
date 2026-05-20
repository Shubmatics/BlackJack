let sum = 0
let cards = []
let message = ""

let messageEl = document.getElementById("message-el")
let cardEl = document.getElementById("card-el")
let sumEl = document.getElementById("sum-el")
let playerEl = document.getElementById("player-el")
isAlive = false
gotBlackJack = false



function getrandomCard() {
  let randomCard =  Math.floor (Math.random() * 13) + 1
    if (randomCard >10) {
        return 10
    }
    else if (randomCard === 1) {
    return 11
    }
    return randomCard
}

function startGame() {
    isAlive = true
    let firstCard = getrandomCard()
    let secondCard = getrandomCard()
    cards = [firstCard, secondCard]
    sum = firstCard + secondCard
    renderGame()
    
}


function renderGame() {  
cardEl.textContent= "Cards: "
for( i= 0; i < cards.length; i++ ){
    cardEl.textContent += cards[i] + " "
    }
    sumEl.textContent = "Sum: " + sum

    if (sum < 21) {
        message = ("do you wish to continue?")
    }
    else if (sum === 21){
        message = ("Wow! You got BlackJack. Congratulations")
        gotBlackJack = true
    }
    else if (sum > 21) { 
        message = ("You are out of the game.")
        isAlive = false
    }
    messageEl.textContent = message


}

function newCard() {
    if (isAlive === true && gotBlackJack === false) {
        renderGame()
    }
    let newCard = getrandomCard()
    cards.push(newCard)
    sum += newCard
}