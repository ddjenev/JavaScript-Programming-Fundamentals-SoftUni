function townInfo(town, population, area) {
    let townValid = true;
    let populationValid = true;
    let areaValid = true;

    if (town.length < 3) {
        townValid = false;
        console.log("Town name must be at least 3 characters!");
    }

    if (population < 0) {
        populationValid = false;
        console.log("Population must be a positive number!");
    }

    if (area < 0) {
        areaValid = false;
        console.log("Area must be a positive number!");
    }

    if (townValid && populationValid && areaValid) {
        console.log(`Town ${town} has population of ${population} and area ${area} square km.`);

    }

}
townInfo('Sofia', 1286383, 492);
townInfo('LA', 1481353, 512);
townInfo('Plovdiv', -45000, 100);
townInfo('Ka', 3600, -50);