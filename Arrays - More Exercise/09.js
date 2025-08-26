function orbit(inputArr) {
    let width = inputArr[0];
    let height = inputArr[1];
    let x = inputArr[2];
    let y = inputArr[3];

    let space = Array(width);

    for (let i = 0; i < space.length; i++) {
        space[i] = Array(height);
    }
    space[x][y] = 1;
    
    for (let row = 0; row < width; row++){
        for(let col = 0; col < height; col++) {
            space[row][col] = Math.max(Math.abs(row - x), Math.abs(col - y)) + 1;
        }
    }

    for (let row of space) {
        console.log(row.join(' '));
        
    }

}
orbit([4, 4, 0, 0]);