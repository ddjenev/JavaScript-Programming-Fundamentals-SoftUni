function firstAndLastKNumbers(input) {
    let k = input.shift();

    let firstSet = input.slice(0, k);
    let secondSet = input.slice(input.length - k, input.length);


    console.log(firstSet.join(' '));
    console.log(secondSet.join(' '));

}
firstAndLastKNumbers([2, 7, 8, 9]);