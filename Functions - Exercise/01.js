function smallestOfThreeNumbers(a, b, c) {
    if (a <= b && a <= c) {
        console.log(a);
        
    } else if (b <= a && b <= c) {
        console.log(b);
        
    } else if (c <= a && c <= b) {
        console.log(c);
        
    } 
}
smallestOfThreeNumbers(600, 342, 123);