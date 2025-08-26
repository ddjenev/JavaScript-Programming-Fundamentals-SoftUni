function schoolGrades(inputArr) {
  let map = new Map();

  for (el of inputArr) {
    [name, ...grades] = el.split(" ");

    grades = grades.map(Number);

    if (map.has(name)) {
      let currentGrades = map.get(name);

      currentGrades = currentGrades.concat(grades);

      map.set(name, currentGrades);
    } else {
      map.set(name, grades);
    }
  }

  let averageGrades = new Map();

  for ([name, grades] of map) {
    let avg = 0;

    for (grade of grades) {
      avg += grade;
    }

    avg = avg / grades.length;

    averageGrades.set(name, avg.toFixed(2));
  }

  let sorted = Array.from(averageGrades)
  .sort((a, b) => a[0].localeCompare(b[0]));

  for ([name, avg] of sorted) {
    console.log(`${name}: ${avg}`);
  }
}
schoolGrades(["Lilly 4 6 6 5", "Tim 5 6", "Tammy 2 4 3", "Tim 6 6"]);
