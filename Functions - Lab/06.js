function signCheck(numOne, numTwo, numThree) {
    let totalNegativeNums = 0;

    if (numOne < 0) {
        totalNegativeNums++;
    }
    if (numTwo < 0) {
        totalNegativeNums++;
    }
    if (numThree < 0) {
        totalNegativeNums++;
    }

    if (totalNegativeNums === 2 || totalNegativeNums === 0) {
        console.log('Positive');
        
    } else {
        console.log('Negative');
        
    }
}
signCheck(5, 12, -15);