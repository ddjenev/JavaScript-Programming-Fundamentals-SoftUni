function factorialDivision(x, y) {
    function factorial(num) {
        let result = 1;

        for (let i = 2; i <= num; i++) {
            result *= i;
        }
        return result;
    }

    let final = factorial(x) / factorial(y);

    console.log(final.toFixed(2));
    
}
factorialDivision(5, 2);