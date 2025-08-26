function inventory(arr) {
  let result = [];

  for (el of arr) {
    let [name, levelRaw, itemsRaw] = el.split(' / ');
    let level = Number(levelRaw);
    let items = itemsRaw ? itemsRaw.split(', ').filter(i => i) : [];
    result.push({'heroName': name, 'heroLevel': level, 'items': items});
  }
  result.sort((a, b) => a.heroLevel - b.heroLevel);

  for (hero of result) {
    console.log(`Hero: ${hero.heroName}`);
    console.log(`level => ${hero.heroLevel}`);
    console.log(`items => ${hero.items.join(', ')}`); 
  }

}
inventory([
  "Isacc / 25 / Apple, GravityGun",
  "Derek / 12 / BarrelVest, DestructionSword",
  "Hes / 1 / Desolator, Sentinel, Antara",
]);