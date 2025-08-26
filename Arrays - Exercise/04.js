function arrayRotation(arr, rotations) {
    let newArr = [];
    let r  = rotations % arr.length;

    for (let i = r; i < arr.length; i++) {
        newArr.push(arr[i])
    }
    for (let i = 0; i < r; i++) {
        newArr.push(arr[i]);
    }

    console.log(newArr.join(' '));
    
}
arrayRotation([51, 47, 32, 61, 21], 2);