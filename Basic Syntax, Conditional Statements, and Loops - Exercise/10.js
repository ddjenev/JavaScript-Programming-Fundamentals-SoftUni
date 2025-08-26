function pyramid(base, integer) {
    let height = 0;
    let stone = 0;
    let marble = 0;
    let lapis = 0;
    let gold = 0;

    for (let i = base; i > 0; i -= 2) {
        height++;
    }

    let currentHeight = 1;

    while (currentHeight <= height) {
        if (base <= 2) {
            let floor = base * base;
            gold += floor;
            currentHeight++;
        } else if (currentHeight % 5 === 0) {
            let floor = base * base;
            base -= 2;
            let currentStone = base * base;
            stone += currentStone;
            let currentLapis = floor - currentStone;
            lapis += currentLapis;
            currentStone = 0;
            currentLapis = 0;
            floor = 0;
            currentHeight++;
        } else {
            let floor = base * base;
            base -= 2;
            let currentStone = base * base;
            stone += currentStone;
            let currentMarble = floor - currentStone;
            marble += currentMarble;
            currentStone = 0;
            currentMarble = 0;
            floor = 0;
            currentHeight++;
        }
    }

    height *= integer;

    let finalStone = stone * integer;
    let finalMarble = marble * integer;
    let finalLapis = lapis * integer;
    let finalGold = gold * integer;
    let finalHeight = Math.floor(height);

    console.log(`Stone required: ${Math.ceil(finalStone)}`);
    console.log(`Marble required: ${Math.ceil(finalMarble)}`);
    console.log(`Lapis Lazuli required: ${Math.ceil(finalLapis)}`);
    console.log(`Gold required: ${Math.ceil(finalGold)}`);
    console.log(`Final pyramid height: ${finalHeight}`);

}
pyramid(11, .75);