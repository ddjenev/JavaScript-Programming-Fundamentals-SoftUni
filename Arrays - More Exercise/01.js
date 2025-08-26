function printNthElement(arr) {
    let N = Number(arr[arr.length - 1]);
    let result = [];
    
    for (let i = 0; i < arr.length - 1; i += N) {
        result.push(arr[i]);
    }

    console.log(result.join(' '));
}
printNthElement(['dsa', 'asd', 'test', 'test', '2']);