function storage(inputArr) {
    let map = new Map();

    for (current of inputArr) {
       [item, quantity] = current.split(' ');
        quantity = Number(quantity);

        if (map.has(item)) {
            let oldQuantity = map.get(item);
            let newQuantity = oldQuantity + quantity;
            map.set(item, newQuantity);
        } else {
            map.set(item, quantity)
        }
    }

    for (entry of map) {
        console.log(`${entry[0]} -> ${entry[1]}`);
        
    }
}
storage(['apple 50',
'apple 61',
'coffee 115',
'coffee 40']
);