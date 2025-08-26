function taxCalculator(input) {
    let array = input[0].split('>>');
    let totalTax = 0;

    for (let i = 0; i < array.length; i++) {
        let current = array[i].split(' ')
        let carType = current.shift();
        let yearsUsed = current.shift();
        let kilometers = current.shift();
        
        if (carType !== 'family' && carType !== 'heavyDuty' && carType !== 'sports') {
            console.log('Invalid car type.');
            continue;
        }

        let price = 0;

        switch (carType) {
            case 'family':
                price += 50;
                price -= (5 * yearsUsed);
                price += parseInt(kilometers / 3000) * 12;
                break;
            case 'heavyDuty':
                price += 80;
                price -= (8 * yearsUsed);
                price += parseInt(kilometers / 9000) * 14;
                break;
            case 'sports':
                price += 100;
                price -= (9 * yearsUsed);
                price += parseInt(kilometers / 2000) * 18;
                break;
            
        }
        totalTax += price;
        console.log(`A ${carType} car will pay ${price.toFixed(2)} euros in taxes.`);
        
    }
    console.log(`The National Revenue Agency will collect ${totalTax.toFixed(2)} euros in taxes.`);
    
}
taxCalculator([ 'family 5 3210>>pickUp 1 1345>>heavyDuty 7 21000>>sports 5 9410>>family 3 9012' ]);