let coinFlip;
let userInput = Number(prompt('Please enter a number'));

for (x = 0; x < userInput; x++) {
    coinFlip = Math.round(Math.random());

    if (coinFlip === 0) {
        console.log('Heads')
    } else {
        console.log('Tails')
    } 
}