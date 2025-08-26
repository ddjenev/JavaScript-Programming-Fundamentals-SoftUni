function specialNumbers(n) {
    for (let i = 1; i <= n; i++) {
        let nAsString = String(i);
        let sum = 0;

        for (let y = 0; y < nAsString.length; y++) {
            let current = Number(nAsString[y]);
            sum += current;
        }

        if (sum === 5 || sum === 7 || sum === 11) {
            console.log(`${i} -> True`);
        } else {
            console.log(`${i} -> False`);
        }

    }
}
specialNumbers(15);
specialNumbers(20);