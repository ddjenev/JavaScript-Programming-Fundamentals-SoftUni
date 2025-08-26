function nextDay(year, month, day) {

    let date = new Date(year, month - 1, day + 1);
    let final = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
    console.log(final);
    
}
nextDay(2016, 9, 30);