function requiredReading(pages, read, days) {
    let timeNeeded = pages / read;
    let timeDaily = timeNeeded / days;

    console.log(timeDaily);
    
}
requiredReading(212, 20, 2);
requiredReading(432, 15, 4);