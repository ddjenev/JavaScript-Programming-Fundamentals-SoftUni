function nonDecreasingSubset(array) {
    let biggest = array[0];
    let result = array.filter(function (num) {
        if (num >= biggest) {
            biggest = num;
            return true;
        }
        return false;
    });
    console.log(result.join(' '));
}
nonDecreasingSubset([ 1, 3, 8, 4, 10, 12, 3, 2, 24]);