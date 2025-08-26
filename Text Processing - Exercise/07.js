function cutAndReverse(input) {
    let first = input.slice(0, input.length / 2);
    let second = input.slice(input.length / 2);
    
    let firstReversed = Array.from(first).reverse().join('');
    let secondReversed = Array.from(second).reverse().join('');

    console.log(firstReversed);
    console.log(secondReversed);  
}
cutAndReverse('tluciffiDsIsihTgnizamAoSsIsihT');