function processOddNumbers(array) {
    let result = array
        .filter((num, i) => i % 2 === 1)
        .map(x => 2 * x)
        .reverse();

    console.log(result.join(' '));
}
processOddNumbers([3, 0, 10, 4, 7, 3]);