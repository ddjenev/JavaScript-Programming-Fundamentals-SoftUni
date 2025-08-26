function bitcoinMining(array) {
    let wallet = 0;
    let totalDays = array.length;
    let bitCoins = 0;
    let dayCount = 1;
    let dayFirstBought = 0;

    for (let i = 0; i < totalDays; i++) {
        let grams = array[i];
        if (dayCount % 3 === 0) {
            grams *= 0.70;
        }
        let gold = grams * 67.51;
        wallet += gold;
        gold = 0;




        while (wallet >= 11949.16) {
            wallet -= 11949.16;
            bitCoins++;
            if (bitCoins === 1) {
                dayFirstBought += dayCount;
            }
        }



        dayCount++;
    }

    console.log(`Bought bitcoins: ${bitCoins}`);
    if (bitCoins !== 0) {
        console.log(`Day of the first purchased bitcoin: ${dayFirstBought}`);
    }
    console.log(`Left money: ${wallet.toFixed(2)} lv.`);
}
bitcoinMining([3124.15, 504.212, 2511.124]);