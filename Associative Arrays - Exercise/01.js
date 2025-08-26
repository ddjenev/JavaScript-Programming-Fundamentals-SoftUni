function wordsTracker(inputArr) {
    let map = new Map();
    let words = inputArr.shift()
    .split(' ');

    for (word of words) {
        map.set(word, 0);
    }

    for (el of inputArr) {
        if (map.has(el)) {
            let oldValue = map.get(el);
            map.set(el, oldValue + 1);
        }
    }
    
    let sorted = Array.from(map)
    .sort((a, b) => b[1] - a[1]);

    for ([word, count] of sorted) {
        console.log(`${word} - ${count}`);
        
    }
}
wordsTracker([
  "this sentence",
  "In",
  "this",
  "sentence",
  "you",
  "have",
  "to",
  "count",
  "the",
  "occurrences",
  "of",
  "the",
  "words",
  "this",
  "and",
  "sentence",
  "because",
  "this",
  "is",
  "your",
  "task",
]);
