function experienceGaining(input) {
    let xpRequired = input.shift();
    let battlesCount = input.shift();
    let xp = 0;
    let counter = 0;

    for (let i = 1; i <= battlesCount; i++) {
        let current = input[i - 1];

        if (xp >= xpRequired) {
            break;
        }
        if (i % 3 === 0) {
            current *= 1.15;
        }
        if (i % 5 === 0) {
            current *= 0.90;
        }
        if (i % 15 === 0) {
            current *= 1.05;
        }

        xp += current;
        counter++
    }

    if (xp >= xpRequired) {
        console.log(`Player successfully collected his needed experience for ${counter} battles.`);
        
    } else {
        console.log(`Player was not able to collect the needed experience, ${(xpRequired - xp).toFixed(2)} more needed.`);
        
    }
}
experienceGaining([400,
5,
50,
100,
200,
100,
20])

;