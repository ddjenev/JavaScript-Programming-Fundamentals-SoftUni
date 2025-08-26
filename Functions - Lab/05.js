function simpleCalculator(x, y, operator) {

    let calculator = (numOne, numTwo, operator) => ({
        multiply: (a, b) => a * b,
        divide: (a, b) => a / b,
        add: (a, b) => a + b,
        subtract: (a, b) => a - b
    }[operator](numOne, numTwo));

    console.log(calculator(x, y, operator));
}
simpleCalculator(5, 5, 'multiply');