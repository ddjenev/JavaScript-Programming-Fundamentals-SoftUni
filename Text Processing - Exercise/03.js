function extractFile(path) {
    let words = path.split('\\');
    let last = words[words.length - 1];
    let lastDot = last.lastIndexOf('.');
    let file = last.slice(0, lastDot);
    let ext = last.slice(lastDot + 1);

    console.log(`File name: ${file}`);
    console.log(`File extension: ${ext}`);
}
extractFile('C:\\Internal\\training-internal\\Template.bak.pptx');