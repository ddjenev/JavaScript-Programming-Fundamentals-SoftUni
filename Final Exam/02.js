function bossRush(inputArr) {
  let regex = /\|([A-Z]{4,})\|:#([A-Za-z]+ [A-Za-z]+)#/;
  let inputCount = inputArr.shift();

  for (let line of inputArr) {
    let match = line.match(regex);
    if (match) {
      console.log(`${match[1]}, The ${match[2]}`);
      console.log(`>> Strength: ${match[1].length}`);
      console.log(`>> Armor: ${match[2].length}`);
    } else {
      console.log("Access denied!");
    }
  }
}
bossRush([
  "3",
  "|PETER|:#Lead architect#",
  "|GEORGE|:#High Overseer#",
  "|ALEX|:#Assistant Game Developer#",
]);
