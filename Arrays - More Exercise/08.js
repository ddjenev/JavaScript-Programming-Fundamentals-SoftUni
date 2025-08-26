function diagonalAttack(inputArr) {
    let numArr = [];

    for (let el of inputArr) {
        let current = el.split(' ')
        .map(el => Number(el));
        numArr.push(current)
    }

    let diagonalLeft = 0;
    let diagonalRight = 0;
    let n = numArr.length;

    for (let i = 0; i < n; i++) {
        diagonalLeft += numArr[i][i];
        diagonalRight += numArr[i][n - 1 - i];
    }

    if (diagonalLeft === diagonalRight) {
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                if (i !== j && i + j !== n - 1) {
                    numArr[i][j] = diagonalLeft;
                }
            }
        }
        numArr.forEach(element => {
            console.log(element.join(' '));
            
        });
        
        
    } else {
        inputArr.forEach(element => {
            console.log(element);
        });
    }
}
diagonalAttack([
'5 3 12 3 1',
'11 4 23 2 5',
'101 12 3 21 10',
'1 4 5 2 2',
'5 22 33 11 1']);