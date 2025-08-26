function arrayManipulations(input) {
    let array = input
    .shift()
    .split(' ')
    .map(Number);

    for (let i = 0; i < input.length; i++) {
        let [command, firstNum, secondNum]
            = input[i].split(' ');
        
        firstNum = Number(firstNum)
        secondNum = Number(secondNum);

        switch (command) {
            case 'Add':
                array.push(firstNum);
                break;
            case 'Remove':
                array = array.filter(num => num !== firstNum);
                break;
            case 'RemoveAt':
                array.splice(firstNum, 1);
                break;
            case 'Insert':
                array.splice(secondNum, 0 ,firstNum);
                break;
        }
    }
    console.log(array.join(' '));
    
}
arrayManipulations(['6 12 2 65 6 42',
'Add 8',
'Remove 12',
'RemoveAt 3',
'Insert 6 2']
)