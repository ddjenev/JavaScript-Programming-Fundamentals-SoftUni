function reverseAnArray(n, inputArr) {
    let arr = [];

    for (let i = 0; i < n; i++) {
        arr.push(inputArr[i]);
    }

    let result = '';
    for (let j = arr.length - 1; j >= 0; j--) {
        result += `${arr[j]} `;
    }

    console.log(result);
    
}
reverseAnArray(3, [10, 20, 30, 40, 50]);