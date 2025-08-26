function meetings(arr) {
  let schedule = {};

  for (el of arr) {
    [day, name] = el.split(" ");

    if (schedule.hasOwnProperty(day)) {
      console.log(`Conflict on ${day}!`);
    } else {
      schedule[day] = name;
      console.log(`Scheduled for ${day}`);
    }
  }

  for (el in schedule) {
    console.log(`${el} -> ${schedule[el]}`);
  }
}
meetings(["Monday Peter", "Wednesday Bill", "Monday Tim", "Friday Tim"]);
