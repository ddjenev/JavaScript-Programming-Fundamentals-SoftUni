function primeNumberChecker(number) {
    let prime = true;

    if (number === 1 || number === 2) {
        prime = true;
    }
    for (let i = 2; i < number; i++) {
        if (number % i === 0) {
            prime = false;
        }
    }
    console.log(prime);
}
primeNumberChecker(8);