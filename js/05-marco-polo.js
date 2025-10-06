let number = 0;

do {
    if ((number % 3 === 0) && !(number % 5 === 0)) {
        console.log('Marco!')
    } else if ((number % 5 === 0) && !(number % 3 === 0)) {
        console.log('Polo!')
    } else if ((number % 3 === 0 && number % 5 === 0)) {
        console.log('Marco! Polo!')
    } else {
        console.log(number)
    }
    number++

} while (number <= 100)