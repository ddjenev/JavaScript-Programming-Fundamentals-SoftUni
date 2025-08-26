function biggestNum(x, y, z) {
    if (x >= y && x >= z) {
        console.log(x);  
    } else

    if (y >= x && y >= z) {
        console.log(y);   
    } else

    if (z >= x && z >= y) {
        console.log(z);   
    }
}
biggestNum(2, 2, 2)