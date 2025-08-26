function messagesManager(inputArr) {
  let capacity = Number(inputArr.shift());
  let manager = new Map();

  for (let line of inputArr) {
    if (line.includes("Add")) {
      let [comm, username, sent, received] = line.split("=");

      if (!manager.has(username)) {
        manager.set(username, {
          sent: Number(sent),
          received: Number(received),
        });
      }
    }
    if (line.includes("Message")) {
      let [comm, sender, receiver] = line.split("=");

      if (manager.has(sender) && manager.has(receiver)) {
        manager.get(sender).sent += 1;
        manager.get(receiver).received += 1;

        let countSender =
          manager.get(sender).sent + manager.get(sender).received;

        if (countSender >= capacity) {
          manager.delete(sender);
          console.log(`${sender} reached the capacity!`);
        }

        let countReceiver =
          manager.get(receiver).sent + manager.get(receiver).received;

        if (countReceiver >= capacity) {
          manager.delete(receiver);
          console.log(`${receiver} reached the capacity!`);
        }
      }
    }
    if (line.includes("Empty")) {
      let [comm, user] = line.split("=");

      if (manager.has(user)) {
        manager.delete(user);
      } else if (user === "All") {
        manager.clear();
      }
    }
    if (line === "Statistics") {
      let size = manager.size;
      console.log(`Users count: ${size}`);

      for (let [user, messages] of manager) {
        let total = messages.sent + messages.received;
        console.log(`${user} - ${total}`);
      }
    }
  }
}
messagesManager(["20",
"Add=Mark=3=9",
"Add=Berry=5=5",
"Add=Clark=4=0",
"Empty=Berry",
"Add=Blake=9=3",
"Add=Michael=3=9",
"Add=Amy=9=9",
"Message=Blake=Amy",
"Message=Michael=Amy",
"Statistics"])

