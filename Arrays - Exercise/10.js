function ladybugs(arr) {
    let fieldSize = arr[0];
    let field = Array(fieldSize).fill(0);
    let allPositions = arr[1].split(' ');

    for (let i = 0; i < allPositions.length; i++) {
        allPositions[i] = Number(allPositions[i]);
    }
    for (let i = 0; i < allPositions.length; i++) {
        if (allPositions[i] >= 0 && allPositions[i] < fieldSize)
            field[allPositions[i]] = 1;
    }

    for (let i = 2; i < arr.length; i++) {
        let command = arr[i].split(' ');
        let ladybugIndex = Number(command[0]);
        let direction = command[1];

        let flyLength = Number(command[2]);

        if (flyLength === 0) {
            continue;
        }

        let newPosition;
        if (flyLength < 0) {
            flyLength = Math.abs(flyLength);
            if (direction === 'right') {
                direction = 'left';
            } else {
                direction = 'right';
            }
        }

        if (ladybugIndex >= 0 && ladybugIndex < fieldSize && field[ladybugIndex] === 1) {
            field[ladybugIndex] = 0;
            if (direction === 'right') {
                newPosition = ladybugIndex + flyLength;
            } else {
                newPosition = ladybugIndex - flyLength;
            }

            while (newPosition >= 0 && newPosition < fieldSize && field[newPosition] === 1) {

                if (direction === 'right') {
                    newPosition += flyLength;
                } else {
                    newPosition -= flyLength;
                }
            }

            if (newPosition >= 0 && newPosition < fieldSize) {
                field[newPosition] = 1;
            }
        }
    }
    console.log(field.join(' '));
}
ladybugs([5, '3', '3 left 2', '1 left -2']);