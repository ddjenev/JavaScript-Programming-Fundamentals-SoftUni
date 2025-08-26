function city(object) {
    for (el of Object.entries(object)) {
        let [key, value] = el;
        console.log(`${key} -> ${value}`);
        
    }
}
city({
    name: "Sofia",
    area: 492,
    population: 1238438,
    country: "Bulgaria",
    postCode: "1000"
});