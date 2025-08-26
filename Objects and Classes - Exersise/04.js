function movies(arr) {
    let result = [];

    for (el of arr) {
        if (el.includes('addMovie')) {
            let current = el.split('addMovie ')[1];
            result.push({'name': current});

        } else if (el.includes('directedBy')) {
            let [name, director] = el.split(' directedBy ');
            let movie = result.find(m => m.name === name);
            if (movie) {
                movie.director = director;
            }

        } else if (el.includes('onDate')) {
            let [name, date] = el.split(' onDate ');
            let movie = result.find(m => m.name === name);
            if (movie) {
                movie.date = date;
            }
        }
    }
    for (el of result) {
        if (el.director && el.date)
        console.log(JSON.stringify(el));
        
    }
}
movies([
'addMovie The Avengers',
'addMovie Superman',
'The Avengers directedBy Anthony Russo',
'The Avengers onDate 30.07.2010',
'Captain America onDate 30.07.2010',
'Captain America directedBy Joe Russo'
]
);