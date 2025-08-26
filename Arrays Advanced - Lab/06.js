function smallestTwoNumbers(input) {
    let sortedInAscending = input.sort((a, b) => a - b);
    let result = sortedInAscending.slice(0, 2);
    console.log(result.join(' '));
    
}
smallestTwoNumbers([3, 0, 10, 4, 7, 3]);