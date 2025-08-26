function condenseArray(arr) {
    if (arr.length === 1) {
        console.log(arr[0]);
        return;        
    }
    let result = [];

    while (true) {
        for (let i = 0; i < arr.length - 1; i++) {
            let x = arr[i];
            let y = arr[i + 1];

            let sum = x + y;

            result.push(sum);
        }

        if (result.length === 1) {
            break;
        }

        arr = result;
        result = [];
    }
    console.log(result[0]); 
}
condenseArray([2, 10, 3]);