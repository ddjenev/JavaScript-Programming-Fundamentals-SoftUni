function evenAndOddSubs(arr) {
    let even = 0;
    let odd = 0;

    for (let num of arr) {
        if (num % 2 === 0) {
            even += num;
        } else {
            odd += num;
        }
    }
    console.log(even - odd);
}
evenAndOddSubs([3,5,7,9]);;