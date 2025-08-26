function revealWords(words, sentence) {
  let wordsArr = words.split(", ");

  let library = {};

  for (let word of wordsArr) {
    let key = "*".repeat(word.length);
    library[key] = word;
  }

  let sentenceSplit = sentence.split(" ");

  for (let i = 0; i < sentenceSplit.length; i++) {
    let current = sentenceSplit[i];

    if (library.hasOwnProperty(current)) {
      sentenceSplit[i] = library[current];
    }
  }

  console.log(sentenceSplit.join(" "));
}
revealWords(
  "great",
  "softuni is ***** place for learning new programming languages"
);
