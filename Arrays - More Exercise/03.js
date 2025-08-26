function rotateArray(arr) {
    let rotations = Number(arr[arr.length - 1]);
    arr.pop(arr.length - 1);

    for (i = 0; i < rotations; i++) {
        arr.unshift(arr[arr.length - 1]);
        arr.pop(arr[arr.length - 1]);
    }

    console.log(arr.join(' '));
}
rotateArray(['Banana', 'Orange', 'Coconut', 'Apple', '15']);