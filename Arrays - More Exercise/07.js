function spiralMatrix(rows, cols) {
    let matrix = Array(rows).fill().map(() => Array(cols).fill(0));

    let number = 1;
    let startRow = 0;
    let endRow = rows - 1;
    let startCol = 0;
    let endCol = cols - 1;

    while (startRow <= endRow && startCol <= endCol) {
        
        for (let col = startCol; col <= endCol; col++) {
            matrix[startRow][col] = number++;
        }
        startRow++;

        for (let row = startRow; row <= endRow; row++) {
            matrix[row][endCol] = number++;
        }
        endCol--;

        if (startRow <= endRow) {
            for (let col = endCol; col >= startCol; col--) {
                matrix[endRow][col] = number++;
            }
            endRow--;
        }

        if (startCol <= endCol) {
            for (let row = endRow; row >= startRow; row--) {
                matrix[row][startCol] = number++;
            }
            startCol++;
        }
    }

    for (let row of matrix) {
        console.log(row.join(' '));
    }
}
spiralMatrix(5, 5)