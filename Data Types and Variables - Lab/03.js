function rightPlace(x, y, z) {
    let word = x.replace ('_', y);

    if (word === z) {
        console.log('Matched');
    } else {
        console.log('Not Matched');
    }
}
rightPlace('Str_ng', 'i', 'String');