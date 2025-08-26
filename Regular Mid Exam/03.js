function phoneShop(input) {
    let rawStorage = input.shift();
    let storage = rawStorage.split(', ');
    
    let index = 0;
    let command = input[index];

    while (command !== 'End') {
        let [action, product] = command.split(' - ');

        switch (action) {
            case 'Add':
                if (storage.includes(product)) {
                    break;
                } else {
                    storage.push(product);
                }
                break;

            case 'Remove':
                if (storage.includes(product)) {
                    storage = storage.filter(el => el !== product)
                    break;
                } else {
                    break;
                }

            case 'Bonus phone':
                let [oldPhone, newPhone] = product.split(':');
                if (storage.includes(oldPhone)) {
                    let id = storage.indexOf(oldPhone);
                    storage.splice(id + 1, 0, newPhone);
                } else {
                    break;
                }
            case 'Last':
                if (storage.includes(product)) {
                    let id = storage.indexOf(product);
                    let item = storage.splice(id, 1);
                    storage.push(item);
                } else {
                    break;
                }
        }
        index++;
        command = input[index];
    }
    
    console.log(storage.join(', '));
    
    
    
}
phoneShop(["SamsungA50, MotorolaG5, HuaweiP10",
"Last - SamsungA50",
"Add - MotorolaG5",
"End"]);
