function towns(arr) {
    let result = [];

    for (let el of arr) {
        [city, latitude, longitude] = el.split(' | ');
        let current = {'town': city, 'latitude': Number(latitude).toFixed(2), 'longitude': Number(longitude).toFixed(2)};
        
        result.push(current)

    }
    for (let town of result) {
        console.log(town);
        
    }
    
}
towns(['Sofia | 42.696552 | 23.32601',
'Beijing | 39.913818 | 116.363625']);