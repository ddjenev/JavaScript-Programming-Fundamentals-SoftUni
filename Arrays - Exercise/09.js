function dungeonestDark(string) {
    let health = 100;
    let coins = 0;
    let rooms = string.split('|');
    let best = 1;

    for (let i = 0; i < rooms.length; i++) {
        let [command, valueStr] = rooms[i].split(' ');
        let value = Number(valueStr);

        switch (command) {
            case 'potion':

                if (health + value > 100) {
                    console.log(`You healed for ${100 - health} hp.`);
                    health = 100;
                    console.log(`Current health: ${health} hp.`);
                } else {
                    health += value;
                    console.log(`You healed for ${value} hp.`);
                    console.log(`Current health: ${health} hp.`);
                }

                break;

            case 'chest':
                coins += value;
                console.log(`You found ${value} coins.`);
                break;

            default:
                health -= value;
                if (health <= 0) {
                    console.log(`You died! Killed by ${command}.`);
                    console.log(`Best room: ${best}`);
                    return;
                } else {
                    console.log(`You slayed ${command}.`);
                }
                break;
        }
        best++;
    }
    console.log("You've made it!");
    console.log(`Coins: ${coins}`);
    console.log(`Health: ${health}`);
}
dungeonestDark("rat 10|bat 20|potion 10|rat 10|chest 100|boss 70|chest 1000");
// dungeonestDark("cat 10|potion 30|orc 10|chest 10|snake 25|chest 110");