function spiceMustFlow(startingYield) {
    let currentYield = startingYield;
    let storage = 0;
    let dayCounter = 0;

    while (currentYield >= 100) {

        storage += currentYield;

        if (storage >= 26) {
            storage -= 26;
        }
        currentYield -= 10;
        dayCounter++;
    }

    if (storage >= 26) {
        storage -= 26;
    }

    console.log(dayCounter);
    console.log(storage);
}
spiceMustFlow(111);
spiceMustFlow(450);