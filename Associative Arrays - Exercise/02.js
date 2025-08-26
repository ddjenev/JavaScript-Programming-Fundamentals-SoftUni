function oddOccurences(string) {
  let arr = string.split(" ");
  let map = new Map();

  for (word of arr) {
    let lower = word.toLowerCase();
    map.set(lower, (map.get(lower) || 0) + 1);
  }

  let result = [];

  for ([key, value] of map) {

    if (value % 2 !== 0) {
        result.push(key);
    }
  }
  console.log(result.join(' '));
}
oddOccurences("Java C# Php PHP Java PhP 3 C# 3 1 5 C#");