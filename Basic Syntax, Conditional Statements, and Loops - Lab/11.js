function sumOfOddNums(n) {
    let current = 1;
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        console.log(current);
        sum += current;
        current += 2;
    }
    console.log(`Sum: ${sum}`);
    
}
sumOfOddNums(5);