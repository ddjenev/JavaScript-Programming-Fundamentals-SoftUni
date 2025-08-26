function bombNumbers(arr, bombArr) {
    let [bomb, power] = bombArr;

    while (arr.includes(bomb)) {
        let index = arr.indexOf(bomb);
        let start = index - power;
        if (start < 0) {
            start = 0;
        }
        let end = index + power;
        if (end > arr.length - 1) {
            end = arr.length - 1;
        }
        arr.splice(start, end - start + 1);
    }
    function sumArray(arr) {
        let result = 0;
        for (el of arr) {
            result += el;
        }
        return result;
    }

    console.log((sumArray(arr)));
    

}
bombNumbers([1, 2, 2, 4, 2, 2, 2, 9],
[4, 2]
);