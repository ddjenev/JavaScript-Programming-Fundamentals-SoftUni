function springVacation(inputArr) {
    let days = Number(inputArr.shift());
    let budget = Number(inputArr.shift());
    let people = Number(inputArr.shift());
    let fuelPerKm = Number(inputArr.shift());
    let foodPerPersonDaily = Number(inputArr.shift());
    let roomPerPersonDaily = Number(inputArr.shift());
    let enough = true;

    let priceFood = people * foodPerPersonDaily * days;
    let priceRoom = people * roomPerPersonDaily * days;
   
    if (people > 10) {
        priceRoom *= 0.75;
    }

    let spent = priceFood + priceRoom;

    for (let day = 1; day <= days; day++) {    
            
            let kilometersTravelled = Number(inputArr.shift());
            let dailyFuelPrice = fuelPerKm * kilometersTravelled;
            spent += dailyFuelPrice;

            if (day % 3 === 0 || day % 5 === 0) {
                spent += spent * 0.40;
            }
            if (day % 7 === 0) {
                budget += spent / people;
            }
            if (spent > budget) {
                let money = Math.abs(budget - spent);
                enough = false;
                console.log(`Not enough money to continue the trip. You need ${money.toFixed(2)}$ more.`);
                return;
            }
    }
    if (enough) {
        let money = budget - spent;
        console.log(`You have reached the destination. You have ${money.toFixed(2)}$ budget left.`);
        
    }
}
springVacation(["10",
"20500",
"11",
"1.2",
"8",
"13",
"100",
"150",
"500",
"400",
"600",
"130",
"300",
"350",
"200",
"300"
]);