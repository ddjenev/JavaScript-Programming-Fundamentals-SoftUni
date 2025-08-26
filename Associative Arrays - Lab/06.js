function wordOccurences(inputArr) {
    let map = new Map();

    for (el of inputArr) {
        if (!map.has(el)) {
            map.set(el, 1)
        } else {
            let old = map.get(el);
            map.set(el, old + 1)
        }
    }
    let sorted = Array.from(map)
    .sort((a, b) => b[1] - a[1]);

    for ([word, count] of sorted) {
        console.log(`${word} -> ${count} times`);  
    }
}
wordOccurences(["Here", "is", "the", "first", "sentence", "Here", "is", "another", "sentence", "And", "finally", "the", "third", "sentence"]);