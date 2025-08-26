function furniture(input) {
  let pattern = />>([A-Z]\w+)<<(\d+\.?\d+)!(\d+)/;
  let bought = [];
  let total = 0;

  for (let line of input) {
    if (line === "Purchase") break;

    let match = line.match(pattern);
    if (match) {
      let name = match[1];
      let price = parseFloat(match[2]);
      let quantity = parseInt(match[3]);

      bought.push(name);
      total += price * quantity;
    }
  }

  console.log("Bought furniture:");
  bought.forEach((item) => console.log(item));
  console.log(`Total money spend: ${total.toFixed(2)}`);
}
furniture([
  ">>Laptop<<312.2323!3",
  ">>TV<<300.21314!5",
  ">Invalid<<!5",
  ">>TV<<300.21314!20",
  ">>Invalid<!5",
  ">>TV<<30.21314!5",
  ">>Invalid<<!!5",
  "Purchase",
]);
