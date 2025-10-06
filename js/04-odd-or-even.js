let number = 0;

do {
    if (number % 2 === 0) {
        console.log(number + ' is even')
    }  else {
        console.log(number + ' is odd')
    }
    number++
} while (number <= 15)