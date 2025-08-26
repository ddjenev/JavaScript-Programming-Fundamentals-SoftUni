function storeProvision(stockArr, orderArr) {
    let stock = {};

    for (let i = 0; i < stockArr.length; i+=2) {
        let product = stockArr[i];
        let quantity = Number(stockArr[i + 1]);
        stock[product] = quantity;
    }

    for (let i = 0; i < orderArr.length; i += 2) {
        let product = orderArr[i];
        let quantity = Number(orderArr[i + 1]);

        if (stock.hasOwnProperty(product)) {
            stock[product] += quantity;
        } else {
            stock[product] = quantity;
        }

    }
    
    for (el in stock) {
        console.log(`${el} -> ${stock[el]}`); 
    }
}
storeProvision(
    ['Chips', '5', 'CocaCola', '9', 'Bananas', '14', 'Pasta', '4', 'Beer', '2'],
    ['Flour', '44', 'Oil', '12', 'Pasta', '7', 'Tomatoes', '70', 'Bananas', '30']
)