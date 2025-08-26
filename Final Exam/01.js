function stringGame(inputArr) {
  let string = inputArr.shift();

  for (let command of inputArr) {
    let split = command.split(" ");

    if (command.includes("Change")) {
      for (let i = 0; i < string.length; i++) {
        string = string.replace(split[1], split[2]);
      }
      console.log(string);
    } else if (command.includes("Includes")) {
      if (string.includes(split[1])) {
        console.log("True");
      } else {
        console.log("False");
      }
    } else if (command.includes("End")) {
      if (string.endsWith(split[1])) {
        console.log("True");
      } else {
        console.log("False");
      }
    } else if (command.includes("Uppercase")) {
      string = string.toUpperCase();
      console.log(string);
    } else if (command.includes("FindIndex")) {
      console.log(string.indexOf(split[1]));
    } else if (command.includes("Cut")) {
      let arr = Array.from(string);
      let result = arr.splice(split[1], split[2]);
      console.log(result.join(""));
    } else if (command.includes("Done")) {
      return;
    }
  }
}
stringGame([
  "*S0ftUni is the B3St Plac3**",
  "Change 2 o",
  "Includes best",
  "End is",
  "Uppercase",
  "FindIndex P",
  "Cut 3 7",
  "Done",
]);
