function amazingNumbers(num) {
    let numAsString = String(num);
    let result = 0;
    

    for (let i = 0; i < numAsString.length; i++) {
        result += Number(numAsString[i]);
    }

    let resultAsString = String(result);

    if (resultAsString.includes('9')) {
        console.log(`${num} Amazing? True`);
    } else {
        console.log(`${num} Amazing? False`); 
    }
}
amazingNumbers(1233);