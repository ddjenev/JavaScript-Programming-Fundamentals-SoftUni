function reverseInPlace(arr) {
    for (let i = 0; i < arr.length / 2; i++) {
        let reverseIndex = arr.length - 1 - i;

        let value = arr[i];
        let secondValue = arr[reverseIndex];

        arr[i] = secondValue;
        arr[reverseIndex] = value;
    }

    console.log(arr.join(' '));
    
}
reverseInPlace(['a', 'b', 'c', 'd', 'e']);