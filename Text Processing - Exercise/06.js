function pascalCaseSplitter(input) {
    let result = [];
    let start = 0;
    for (let i = 1; i < input.length; i++) {
        if (input[i] >= 'A' && input[i] <= 'Z') {
            result.push(input.slice(start, i));
            start = i;
        }
    }
    result.push(input.slice(start))
    console.log(result.join(', '));  
}
pascalCaseSplitter('SplitMeIfYouCanHaHaYouCantOrYouCan');