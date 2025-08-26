function oddAndEvenSum(input) {

    function oddSum() {
        let inputAsString = input + '';
        let sum = 0;
        for (let i = 0; i < inputAsString.length; i++) {
            if (inputAsString.charAt(i) % 2 !== 0) {
                sum += Number(inputAsString.charAt(i));
            }
        }
        return sum;
    }
    function evenSum() {
        let inputAsString = input + '';
        let sum = 0;
        for (let i = 0; i < inputAsString.length; i++) {
            if (inputAsString.charAt(i) % 2 === 0) {
                sum += Number(inputAsString.charAt(i));
            }
        }
        return sum;
    }
    console.log(`Odd sum = ${oddSum()}, Even sum = ${evenSum()}`);  
}
oddAndEvenSum(1000435);