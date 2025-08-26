function countStringOccurences(text, word) {
    text = text.replace('.', ' ');
    text = text.replace(',', ' ');
    text = text.replace('!', ' ');
    text = text.replace('?', ' ');
    text = text.replace(';', ' ');
    text = text.replace(':', ' ');

    let arr = text.split(' ');

    let counter = 0;

    for (let el of arr) {
        if (el === word) {
            counter++;
        }
    }

    console.log(counter);
    
}
countStringOccurences('softuni is great place for learning new programming languages',
'softuni');