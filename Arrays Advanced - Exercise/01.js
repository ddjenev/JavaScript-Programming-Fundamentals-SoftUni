function train(input) {
    let array = input
    .shift()
    .split(' ')
    .map(Number);

    let wagonCapacity = Number(input.shift());

    function checkIfFit(arr, val, maxValue) {
        for (el of arr) {
            if (el + val <= maxValue) {
                return arr.indexOf(el);
            }
        }
        return undefined;
    }

    for (el of input) {
        if (el.includes('Add')) {
            [_, passengers] = el.split(' ');

            if (Number(passengers) <= wagonCapacity) {
            array.push(Number(passengers));
            }
        } else {
            let passengersToFit = Number(el);
            let freeWagon = checkIfFit(array, passengersToFit, wagonCapacity);
            if (freeWagon !== undefined) {
                array[freeWagon] += passengersToFit;
            }
        }
    }
    console.log(array.join(' '));
      
}
train(['32 54 21 12 4 0 23',
'75',
'Add 10',
'Add 0',
'30',
'10',
'75']);