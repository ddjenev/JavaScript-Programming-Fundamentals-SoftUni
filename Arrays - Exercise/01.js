function addAndSubtract(inputArr) {

    let originalSum = 0;

    for (let i = 0; i < inputArr.length; i++) {
        originalSum += inputArr[i];
    }

    for (let i = 0; i < inputArr.length;  i++) {
        if (inputArr[i] % 2 === 0) {
            inputArr[i] += i;
        } else {
            inputArr[i] -= i;
        }
    }

    let newSum = 0;

    for (let i = 0; i < inputArr.length; i++) {
        newSum += inputArr[i];
    }
    console.log(inputArr);
    console.log(originalSum);
    console.log(newSum);
    
}
addAndSubtract([5, 15, 23, 56, 35]);
addAndSubtract([-5, 11, 3, 0, 2]);