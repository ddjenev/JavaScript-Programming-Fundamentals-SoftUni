function triples(stringN) {
    let alphabet = 'abcdefghijklmnopqrstuvwxyz';

    let input = Number(stringN);

    for (let i = 0; i < input; i++) {
        let first = alphabet[i];

        for (let j = 0; j < input; j++) {
            let second = alphabet[j];

            for (let k = 0; k < input; k++) {
                let third = alphabet[k];

                console.log(`${first}${second}${third}`);

            }
        }
    }
}
triples('3');