function magicMatrices(arr) {
    let expectedSum = arr[0].reduce((a, b) => a + b, 0);

    
    for (let row of arr) {
        let rowSum = row.reduce((a, b) => a + b, 0);
        if (rowSum !== expectedSum) {
            console.log(false);
            return;
        }
    }

    
    for (let col = 0; col < arr[0].length; col++) {
        let colSum = 0;
        for (let row = 0; row < arr.length; row++) {
            colSum += arr[row][col];
        }
        if (colSum !== expectedSum) {
            console.log(false);
            return;
        }
    }

    console.log(true);
}
magicMatrices([[1, 0, 0],
 [0, 0, 1],
 [0, 1, 0]]
)