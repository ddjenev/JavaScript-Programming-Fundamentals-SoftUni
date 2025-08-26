function censoredWords(text, word) {
    text = text.replaceAll(word, '*'.repeat(word.length));
    console.log(text);
    
}
censoredWords('Find the hidden word', 'hidden');