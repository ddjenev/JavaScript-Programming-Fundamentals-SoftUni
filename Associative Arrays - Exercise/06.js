function companyUsers(input) {
  let result = new Map();

  for (let line of input) {
    let [company, employeeID] = line.split(" -> ");
    if (!result.has(company)) {
      result.set(company, new Set());
    }
    result.get(company).add(employeeID);
  }

  let sorted = [...result.entries()].sort((a, b) => a[0].localeCompare(b[0]));

  for (let [company, employees] of sorted) {
    console.log(company);
    for (let employee of employees) {
        console.log(`-- ${employee}`);
    }
  }
}
companyUsers([
  "SoftUni -> AA12345",
  "SoftUni -> BB12345",
  "Microsoft -> CC12345",
  "HP -> BB12345",
]);