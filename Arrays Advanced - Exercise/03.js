function houseParty(input) {
    let array = [];

    for (el of input) {
        let [name] = el.split(' ');

        if (el.includes('is going!')) {
            

            if (array.includes(name)) {
                console.log((`${name} is already in the list!`));
            } else {
                array.push(name);
            }

        } else if (el.includes('is not going!')) {
            
            if (!array.includes(name)) {

                console.log((`${name} is not in the list!`));

            } else {
                array = array.filter(x => x !== name);
            }
        }
    }
    console.log(array.join('\n'));
}
houseParty(
['Tom is going!',
'Annie is going!',
'Tom is going!',
'Garry is going!',
'Jerry is going!']
);