function integerAndFloat(x, y, z) {
    let sum = x + y + z;

    if (sum % 1 === 0) {
        console.log(`${sum} - Integer`);
    } else {
        console.log(`${sum} - Float`);
    }

}
integerAndFloat(10, 90, 1.1);