function gladiatorExpenses(lostCount, helmetPrice, swordPrice, shieldPrice, armorPrice) {
    let expenses = 0;
    let shieldBrokenCounter = 0;

    for (let i = 1; i <= lostCount; i++) {
        let helmetBroken = false;
        let swordBroken = false;
        let shieldBroken = false;
        
        if (i % 2 === 0) {
            helmetBroken = true;
            expenses += helmetPrice;
        }
        if (i % 3 === 0) {
            swordBroken = true;
            expenses += swordPrice;
        }
        if (helmetBroken && swordBroken) {
            shieldBroken = true;
            expenses += shieldPrice;
            shieldBrokenCounter++;
        }
        if (shieldBrokenCounter !== 0 && shieldBrokenCounter % 2 === 0) {
            shieldBrokenCounter = 0;
            expenses += armorPrice
        }
    }
    console.log(`Gladiator expenses: ${expenses.toFixed(2)} aureus`);
}
gladiatorExpenses(23, 12.50, 21.50, 40, 200);