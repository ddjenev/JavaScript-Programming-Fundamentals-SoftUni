function sortNumbers(x, y, z) {
    let small = 0;
    let larger = 0;
    let largest = 0;

    if (x > y && x > z) {
        largest += x;
        if (y > z) {
            larger += y;
            small += z;
        } else {
            larger += z;
            small += y;
        }
    } else if (y > x && y > z) {
        largest += y;
        if (x > z) {
            larger += x;
            small += z;
        } else {
            larger += z;
            small += x;
        }
    } else if (z > x && z > y) {
        largest += z;
        if (x > y) {
            larger += x;
            small += y;
        } else {
            larger += y;
            small += x;
        }
    }
    console.log(largest);
    console.log(larger);
    console.log(small); 
}
sortNumbers(0, 0, 2);